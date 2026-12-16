import { CHAT, chatLink } from "@/lib/store";
import { ChatIcon } from "./Icons";

export default function ChatFloat() {
  return (
    <a
      className={`wa-float wa-float--${CHAT.toLowerCase()}`}
      href={chatLink("Hi Dakini, I saw your website and want to know more.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on ${CHAT}`}
    >
      <ChatIcon size={30} />
    </a>
  );
}
