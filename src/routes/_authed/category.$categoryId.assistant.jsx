import { createFileRoute } from "@tanstack/react-router";
import { getCategory } from "@/config/categories";
import ChatPanel from "@/components/chat/ChatPanel";
import Disclaimer from "@/components/common/Disclaimer";

export const Route = createFileRoute("/_authed/category/$categoryId/assistant")({
  component: CategoryAssistant,
});

function CategoryAssistant() {
  const { categoryId } = Route.useParams();
  const category = getCategory(categoryId);
  if (!category) return null;

  return (
    <div className="space-y-3">
      <ChatPanel category={category} />
      <Disclaimer />
    </div>
  );
}