"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Play } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "command" | "output" | "error" | "json";
}

const COMMAND_SEQUENCE = [
  { command: "whoami", delayBefore: 800, output: "shashanksingh / cs-student" },
  { command: "skills --priority java", delayBefore: 1200, output: "★ Java: 5/5\n★ React: 4.8/5\n★ Web Architecture: 4.8/5\n★ Databases & SQL: 4.5/5" },
  { command: "cat location_info.md", delayBefore: 1500, output: "# Shashank Singh\n📍 Location: Andhra Pradesh, India\n🎓 Specialization: Java & Full Stack Development" },
  { command: "curl -s https://api.shashank.dev/status", delayBefore: 1500, output: "{\n  \"status\": \"Active\",\n  \"looking_for\": \"Java Developer / Full Stack Roles\",\n  \"availability\": \"Immediate\",\n  \"interests\": [\"Spring Boot\", \"Microservices\", \"React\", \"MySQL\"]\n}" },
];

export default function TerminalIntro() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { text: "Welcome to Shashank OS [Version 1.0.4]", type: "output" },
    { text: "Type 'help' or check connection logs...", type: "output" },
  ]);
  const [currentCmdIndex, setCurrentCmdIndex] = useState(0);
  const [currentCommand, setCurrentCommand] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentCmdIndex >= COMMAND_SEQUENCE.length) {
      setIsDone(true);
      return;
    }

    const currentSequence = COMMAND_SEQUENCE[currentCmdIndex];
    let typingTimer: NodeJS.Timeout;

    const startTyping = () => {
      setIsTyping(true);
      let charIdx = 0;
      const cmdText = currentSequence.command;

      const typeChar = () => {
        if (charIdx < cmdText.length) {
          setCurrentCommand((prev) => prev + cmdText[charIdx]);
          charIdx++;
          typingTimer = setTimeout(typeChar, 60);
        } else {
          // Command typing finished, execute command
          setTimeout(() => {
            setLines((prev) => [
              ...prev,
              { text: `$ ${cmdText}`, type: "command" },
              {
                text: currentSequence.output,
                type: currentSequence.output.trim().startsWith("{") ? "json" : "output",
              },
            ]);
            setCurrentCommand("");
            setIsTyping(false);
            setCurrentCmdIndex((prev) => prev + 1);
          }, 400);
        }
      };

      typeChar();
    };

    const triggerTimer = setTimeout(startTyping, currentSequence.delayBefore);
    return () => {
      clearTimeout(triggerTimer);
      clearTimeout(typingTimer);
    };
  }, [currentCmdIndex]);

  useEffect(() => {
    if (screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight;
    }
  }, [lines, currentCommand]);

  return (
    <div className="w-full max-w-2xl mx-auto rounded-lg overflow-hidden border border-border-theme bg-card-theme/90 backdrop-blur-md shadow-theme-glow font-mono text-sm leading-relaxed text-text-theme">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-bg-theme border-b border-border-theme">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-text-theme/50 select-none font-semibold">
          <Terminal className="w-3 h-3" />
          <span>shashank@javaserver:~</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Terminal Screen */}
      <div ref={screenRef} className="p-5 h-[340px] overflow-y-auto scrollbar-thin scrollbar-thumb-primary-theme/30 scrollbar-track-transparent">
        <div className="flex flex-col gap-2">
          {lines.map((line, idx) => {
            if (line.type === "command") {
              return (
                <div key={idx} className="text-primary-theme font-bold">
                  {line.text}
                </div>
              );
            }
            if (line.type === "json") {
              return (
                <pre key={idx} className="text-secondary-theme pl-4 border-l border-border-theme my-1 overflow-x-auto select-all">
                  <code>{line.text}</code>
                </pre>
              );
            }
            return (
              <div key={idx} className="whitespace-pre-line text-text-theme/70 font-medium">
                {line.text}
              </div>
            );
          })}

          {/* Current typing line */}
          {!isDone && (
            <div className="flex items-center gap-1 text-primary-theme font-bold">
              <span>$ {currentCommand}</span>
              <span className="w-2.5 h-4 bg-primary-theme animate-terminal-blink" />
            </div>
          )}

          {isDone && (
            <div className="flex items-center gap-1 text-primary-theme font-bold">
              <span>$ </span>
              <span className="w-2.5 h-4 bg-primary-theme animate-terminal-blink" />
            </div>
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>
      
      {/* Footer Info */}
      <div className="px-4 py-2 bg-bg-theme border-t border-border-theme flex items-center justify-between text-xs text-text-theme/40 font-semibold">
        <div className="flex items-center gap-1.5">
          <Play className="w-3.5 h-3.5 text-secondary-theme" />
          <span>Simulation Active</span>
        </div>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
