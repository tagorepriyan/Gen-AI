import Header from "@/components/layout/Header";
import ChatWindow from "@/components/chat/ChatWindow";
import MessageInput from "@/components/chat/MessageInput";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-zinc-50 dark:bg-black">
      <Header />
      <main className="flex flex-col flex-1">
        <ChatWindow />
        <MessageInput />
      </main>
    </div>
  );
}
