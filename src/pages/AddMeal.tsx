import { useState, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { format } from "date-fns";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useCreateMeal, MealItem, MealType } from "@/hooks/useMeals";
import { supabase } from "@/integrations/supabase/client";
import { Camera, Upload, Plus, Trash2, Loader2, Sparkles } from "lucide-react";
import { compressImage } from "@/lib/image";

export default function AddMeal() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const createMeal = useCreateMeal();
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const photoAnalysisEnabled = import.meta.env.VITE_ENABLE_AI_PHOTO_ANALYSIS === "true";

  const [mealType, setMealType] = useState<MealType>(
    (searchParams.get("type") as MealType) || "breakfast"
  );
  const [items, setItems] = useState<MealItem[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Manual entry state
  const [manualName, setManualName] = useState("");
  const [manualCalories, setManualCalories] = useState("");
  const [manualProtein, setManualProtein] = useState("");
  const [manualCarbs, setManualCarbs] = useState("");
  const [manualFat, setManualFat] = useState("");

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!photoAnalysisEnabled) {
      toast({
        title: "Photo analysis is disabled",
        description: "Add items manually, or configure and deploy the analyze-food function.",
        variant: "destructive",
      });
      e.target.value = "";
      return;
    }

    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) {
        throw new Error("Session expired. Please sign in again.");
      }

      const { preview, base64, mimeType } = await compressImage(file, { quality: 0.55, maxDimension: 1024 });
      setPhotoPreview(preview);

      const { data, error } = await supabase.functions.invoke("analyze-food", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: {
          image: base64,
          mimeType,
          imageBytes: Math.floor((base64.length * 3) / 4),
        },
      });

      if (error) {
        let backendMessage = "";
        let backendCode = "";
        const status = (error as { context?: { status?: number } }).context?.status;
        if ((error as { context?: Response }).context) {
          try {
            const clone = (error as { context?: Response }).context?.clone();
            if (clone) {
              const json = await clone.json();
              if (typeof json?.error === "string") backendMessage = json.error;
              if (typeof json?.code === "string") backendCode = json.code;
              else if (typeof json?.message === "string") backendMessage = json.message;
            }
          } catch {
            try {
              const clone = (error as { context?: Response }).context?.clone();
              const text = clone ? await clone.text() : "";
              backendMessage = text || "";
            } catch {
              backendMessage = "";
            }
          }
        }

        const message = backendMessage || error.message || "Request failed";
        const lower = message.toLowerCase();

        if (status === 429 && backendCode === "app_rate_limited") {
          throw new Error("Too many analysis attempts. Wait about 60 seconds, then retry.");
        }
        if (status === 429 && backendCode === "provider_rate_limited") {
          throw new Error("AI provider is busy right now. Please retry in a minute.");
        }
        if (status === 429 || lower.includes("rate limit") || message.includes("429")) {
          throw new Error("Rate limit reached. Wait a minute, then retry.");
        }
        if (status === 413) {
          throw new Error("Image is too large. Use a smaller/cropped image and retry.");
        }
        throw new Error(message);
      }

      if (data?.items?.length) {
        setItems((prev) => [...prev, ...data.items]);
        toast({ title: "Food detected!", description: `Found ${data.items.length} item(s). Review and save.` });
      } else {
        toast({ title: "No food detected", description: "Try a clearer photo or add manually.", variant: "destructive" });
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Please try again.";
      toast({ title: "Analysis failed", description: message, variant: "destructive" });
    } finally {
      setAnalyzing(false);
      e.target.value = "";
    }
  };

  const addManualItem = () => {
    if (!manualName.trim()) return;
    setItems((prev) => [
      ...prev,
      {
        food_name: manualName.trim(),
        quantity: 1,
        serving_size: "1 serving",
        calories: parseInt(manualCalories) || 0,
        protein: parseFloat(manualProtein) || 0,
        carbs: parseFloat(manualCarbs) || 0,
        fat: parseFloat(manualFat) || 0,
      },
    ]);
    setManualName("");
    setManualCalories("");
    setManualProtein("");
    setManualCarbs("");
    setManualFat("");
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, field: keyof MealItem, value: string | number) => {
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const handleSave = async () => {
    if (!items.length) {
      toast({ title: "No items", description: "Add at least one food item.", variant: "destructive" });
      return;
    }

    try {
      await createMeal.mutateAsync({
        mealType,
        items,
        date: format(new Date(), "yyyy-MM-dd"),
      });
      toast({ title: "Meal saved!" });
      navigate("/dashboard");
    } catch (err: any) {
      toast({ title: "Error saving meal", description: err.message, variant: "destructive" });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Add Meal</h1>

        <div className="space-y-2">
          <Label>Meal Type</Label>
          <Select value={mealType} onValueChange={(v) => setMealType(v as MealType)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="breakfast">Breakfast</SelectItem>
              <SelectItem value="lunch">Lunch</SelectItem>
              <SelectItem value="dinner">Dinner</SelectItem>
              <SelectItem value="snack">Snack</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Photo Upload */}
        <Card className="border-dashed">
          <CardContent className="p-6">
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handlePhotoUpload}
            />
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />

            {photoPreview ? (
              <div className="space-y-3">
                <img src={photoPreview} alt="Food" className="w-full rounded-xl object-cover max-h-48" />
                {analyzing && (
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <Sparkles className="h-4 w-4" />
                    Analyzing food...
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    disabled={!photoAnalysisEnabled || analyzing}
                    onClick={() => cameraInputRef.current?.click()}
                  >
                    <Camera className="mr-2 h-4 w-4" /> Take Photo
                  </Button>
                  <Button
                    variant="outline"
                    disabled={!photoAnalysisEnabled || analyzing}
                    onClick={() => galleryInputRef.current?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" /> Upload
                  </Button>
                </div>
                {photoAnalysisEnabled ? (
                  <p className="text-sm text-muted-foreground">
                    AI will analyze your food photo automatically
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Photo analysis is off. Use manual entry below.
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Detected / Added Items */}
        {items.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Food Items</h2>
            {items.map((item, idx) => (
              <Card key={idx}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Input
                      value={item.food_name}
                      onChange={(e) => updateItem(idx, "food_name", e.target.value)}
                      className="font-medium text-base border-none p-0 h-auto focus-visible:ring-0"
                    />
                    <Button variant="ghost" size="icon" onClick={() => removeItem(idx)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <div>
                      <Label className="text-xs">Calories</Label>
                      <Input
                        type="number"
                        value={item.calories}
                        onChange={(e) => updateItem(idx, "calories", parseInt(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Protein (g)</Label>
                      <Input
                        type="number"
                        value={item.protein}
                        onChange={(e) => updateItem(idx, "protein", parseFloat(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Carbs (g)</Label>
                      <Input
                        type="number"
                        value={item.carbs}
                        onChange={(e) => updateItem(idx, "carbs", parseFloat(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                    <div>
                      <Label className="text-xs">Fat (g)</Label>
                      <Input
                        type="number"
                        value={item.fat}
                        onChange={(e) => updateItem(idx, "fat", parseFloat(e.target.value) || 0)}
                        className="h-8"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Manual Entry */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Add Manually</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Food name" value={manualName} onChange={(e) => setManualName(e.target.value)} />
            <div className="grid grid-cols-4 gap-2">
              <Input type="number" placeholder="Cal" value={manualCalories} onChange={(e) => setManualCalories(e.target.value)} />
              <Input type="number" placeholder="Protein" value={manualProtein} onChange={(e) => setManualProtein(e.target.value)} />
              <Input type="number" placeholder="Carbs" value={manualCarbs} onChange={(e) => setManualCarbs(e.target.value)} />
              <Input type="number" placeholder="Fat" value={manualFat} onChange={(e) => setManualFat(e.target.value)} />
            </div>
            <Button variant="outline" onClick={addManualItem} className="w-full">
              <Plus className="mr-2 h-4 w-4" /> Add Item
            </Button>
          </CardContent>
        </Card>

        <Button onClick={handleSave} className="w-full h-12 text-base" disabled={createMeal.isPending || !items.length}>
          {createMeal.isPending ? "Saving..." : "Save Meal"}
        </Button>
      </div>
    </AppLayout>
  );
}
