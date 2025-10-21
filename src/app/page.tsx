import { ChatInterface } from "@/components/chat-interface";
import { StudyBuddyLogo } from "@/components/logo";

export default function Home() {
  return (
    <div className="flex h-dvh flex-col bg-background font-body">
      <header className="flex h-16 shrink-0 items-center border-b px-4 sm:px-6 shadow-sm">
        <div className="flex items-center gap-3">
          <StudyBuddyLogo className="h-8 w-8" />
          <h1 className="font-headline text-xl sm:text-2xl font-bold text-foreground">
            StudyBuddy AI
          </h1>
        </div>
      </header>
      <main className="flex-1 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
}
