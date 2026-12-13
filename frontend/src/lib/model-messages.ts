import type { ModelMessage } from "ai";
import type { Infer } from "convex/values";
import type { coreMessage, corePart } from "../../convex/schema/types";

type StoredMessage = Infer<typeof coreMessage>;
type StoredPart = Infer<typeof corePart>;

function toModelPart(part: StoredPart) {
  if (part.type === "text") return part;

  const { mimeType, ...rest } = part;
  return mimeType === undefined ? rest : { ...rest, mediaType: mimeType };
}

export function toModelMessages(history: StoredMessage[]): ModelMessage[] {
  return history.map((message) =>
    typeof message.content === "string"
      ? message
      : { ...message, content: message.content.map(toModelPart) },
  ) as ModelMessage[];
}
