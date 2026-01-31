"use client";

import { useState } from "react";
import {
  moderateRestaurantContent,
  type ModerateRestaurantContentOutput,
} from "@/ai/flows/moderate-restaurant-content";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { sampleContentForModeration } from "@/lib/data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ThumbsUp, AlertTriangle, Loader2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ModerationResult = ModerateRestaurantContentOutput & {
  contentId: string;
};

export default function ModerationPage() {
  const [results, setResults] = useState<ModerationResult[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleModerate = async (contentId: string) => {
    const contentItem = sampleContentForModeration.find(
      (c) => c.id === contentId
    );
    if (!contentItem) return;

    setLoadingId(contentId);
    try {
      const result = await moderateRestaurantContent({
        contentType: contentItem.type as "review" | "menu_description",
        content: contentItem.content,
      });

      setResults((prev) => [
        { ...result, contentId },
        ...prev.filter((r) => r.contentId !== contentId),
      ]);
    } catch (error) {
      console.error("Moderation failed:", error);
      // You could add toast notifications here for errors
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Content Moderation</h1>
      <Card>
        <CardHeader>
          <CardTitle>Content Queue</CardTitle>
          <CardDescription>
            Review and moderate user-submitted content.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {sampleContentForModeration.map((item) => {
            const result = results.find((r) => r.contentId === item.id);
            return (
              <Card key={item.id} className="p-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{item.type}</Badge>
                        <span className="text-sm text-muted-foreground">by {item.author}</span>
                    </div>
                    <p className="text-muted-foreground italic">"{item.content}"</p>
                  </div>
                  <Button
                    onClick={() => handleModerate(item.id)}
                    disabled={!!loadingId}
                    className="w-full md:w-auto flex-shrink-0"
                  >
                    {loadingId === item.id ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <ShieldCheck className="mr-2 h-4 w-4" />
                    )}
                    Moderate
                  </Button>
                </div>
                {result && (
                  <div className="mt-4">
                    {result.isFlagged ? (
                      <Alert variant="destructive">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>Content Flagged: {result.reason}</AlertTitle>
                        <AlertDescription>
                          Suggested Action: {result.suggestedAction}
                        </AlertDescription>
                      </Alert>
                    ) : (
                      <Alert>
                        <ThumbsUp className="h-4 w-4" />
                        <AlertTitle>Content Approved</AlertTitle>
                        <AlertDescription>
                          This content appears to be safe and compliant with policies.
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}