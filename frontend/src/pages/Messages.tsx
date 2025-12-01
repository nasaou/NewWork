import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import api from "../lib/api";
import { Conversation, Message } from "../types/chat";
import { useAuth } from "../contexts/AuthContext";
import {
  Send,
  Paperclip,
  CheckCircle,
  XCircle,
  Briefcase,
  Search,
  MessageSquare,
  ArrowLeft,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { cn } from "../lib/utils";

export const Messages = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] =
    useState<Conversation | null>(null);
  const [currentApplication, setCurrentApplication] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (activeConversation) {
      fetchMessages(activeConversation.id);

      // Fetch application details if recruiter
      if (user?.role === "recruiter") {
        fetchApplication(
          activeConversation.job.id,
          activeConversation.other_user.id
        );
      }

      // Poll for new messages every 5 seconds
      const interval = setInterval(() => {
        fetchMessages(activeConversation.id);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [activeConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchConversations = async () => {
    try {
      const { data } = await api.get("/conversations");
      setConversations(data);
    } catch (error) {
      console.error("Failed to fetch conversations", error);
    }
  };

  const fetchMessages = async (id: number) => {
    try {
      const { data } = await api.get(`/conversations/${id}`);
      setMessages(data);
    } catch (error) {
      console.error("Failed to fetch messages", error);
    }
  };

  const fetchApplication = async (jobId: number, candidateId: number) => {
    try {
      const { data } = await api.get(
        `/jobs/${jobId}/candidates/${candidateId}/application`
      );
      setCurrentApplication(data);
    } catch (error) {
      console.error("Failed to fetch application", error);
      setCurrentApplication(null);
    }
  };

  const handleStatusUpdate = async (status: string) => {
    if (!currentApplication) return;
    try {
      const { data } = await api.put(`/applications/${currentApplication.id}`, {
        status,
      });
      setCurrentApplication(data);
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConversation || !newMessage.trim()) return;

    try {
      const { data } = await api.post(
        `/conversations/${activeConversation.id}/messages`,
        {
          content: newMessage,
          type: "text",
        }
      );
      setMessages([...messages, data]);
      setNewMessage("");
      fetchConversations();
    } catch (error) {
      console.error("Failed to send message", error);
    }
  };

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.other_user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-8rem)] min-h-[600px]">
      <Card
        className="h-full flex overflow-hidden border-neutral-200/60 shadow-xl"
        noPadding
      >
        {/* Sidebar */}
        <div
          className={cn(
            "w-full md:w-96 border-r border-neutral-200 flex-col bg-white",
            activeConversation ? "hidden md:flex" : "flex"
          )}
        >
          <div className="p-4 border-b border-neutral-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-neutral-900 tracking-tight">
                Messages
              </h2>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all placeholder:text-neutral-400"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-200 scrollbar-track-transparent">
            {filteredConversations.length > 0 ? (
              <div className="divide-y divide-neutral-50">
                {filteredConversations.map((conv) => (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={conv.id}
                    onClick={() => setActiveConversation(conv)}
                    className={cn(
                      "p-4 cursor-pointer transition-all hover:bg-neutral-50 relative group",
                      activeConversation?.id === conv.id
                        ? "bg-brand-50/60 hover:bg-brand-50/80"
                        : ""
                    )}
                  >
                    {activeConversation?.id === conv.id && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-brand-600 rounded-r"
                      />
                    )}
                    <div className="flex gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center text-brand-700 font-semibold text-sm border-2 border-white shadow-sm">
                          {conv.other_user.name.charAt(0)}
                        </div>
                        {conv.unread_count > 0 && (
                          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-0.5">
                          <h3
                            className={cn(
                              "font-semibold text-sm truncate",
                              activeConversation?.id === conv.id
                                ? "text-brand-900"
                                : "text-neutral-900"
                            )}
                          >
                            {conv.other_user.name}
                          </h3>
                          {conv.last_message_at && (
                            <span className="text-[10px] text-neutral-400 whitespace-nowrap ml-2">
                              {new Date(
                                conv.last_message_at
                              ).toLocaleDateString(undefined, {
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <Briefcase className="w-3 h-3 text-neutral-400" />
                          <p className="text-xs text-neutral-500 truncate">
                            {conv.job.title}
                          </p>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs text-neutral-500 truncate max-w-[140px]">
                            Click to view conversation
                          </p>
                          {conv.unread_count > 0 && (
                            <Badge
                              variant="brand"
                              className="h-5 min-w-[1.25rem] px-1 flex items-center justify-center"
                            >
                              {conv.unread_count}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="w-5 h-5 text-neutral-400" />
                </div>
                <h3 className="text-sm font-medium text-neutral-900">
                  No conversations found
                </h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Try searching for a different name or job.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div
          className={cn(
            "flex-1 flex-col bg-neutral-50/50",
            !activeConversation ? "hidden md:flex" : "flex"
          )}
        >
          {activeConversation ? (
            <>
              {/* Header */}
              <div className="h-16 px-4 md:px-6 border-b border-neutral-200 bg-white flex justify-between items-center shadow-sm z-10">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveConversation(null)}
                    className="md:hidden p-2 -ml-2 mr-1 text-neutral-600 hover:bg-neutral-100 rounded-full"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center text-brand-700 font-bold text-sm border border-brand-100">
                    {activeConversation.other_user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-900 leading-none mb-1">
                      {activeConversation.other_user.name}
                    </h3>
                    <p className="text-xs text-neutral-500 flex items-center gap-1.5">
                      <Briefcase className="w-3 h-3" />
                      {activeConversation.job.title}
                      <span className="w-1 h-1 rounded-full bg-neutral-300" />
                      {activeConversation.job.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {user?.role === "recruiter" && currentApplication && (
                    <>
                      {currentApplication.status === "hired" ? (
                        <Badge variant="success">Hired</Badge>
                      ) : currentApplication.status === "rejected" ? (
                        <Badge variant="warning">Rejected</Badge>
                      ) : (
                        <>
                          <Button
                            variant="danger"
                            size="sm"
                            className="h-8 gap-1.5 bg-red-50 text-red-600 hover:bg-red-100 border-red-200 shadow-none"
                            onClick={() => handleStatusUpdate("rejected")}
                          >
                            <XCircle className="w-4 h-4" />
                            <span className="hidden sm:inline">Reject</span>
                          </Button>
                          {currentApplication.status !== "shortlisted" && (
                            <Button
                              variant="primary"
                              size="sm"
                              className="h-8 gap-1.5 bg-brand-600 hover:bg-brand-700 border-transparent"
                              onClick={() => handleStatusUpdate("shortlisted")}
                            >
                              <CheckCircle className="w-4 h-4" />
                              <span className="hidden sm:inline">
                                Shortlist
                              </span>
                            </Button>
                          )}
                          <Button
                            variant="primary"
                            size="sm"
                            className="h-8 gap-1.5 bg-green-600 hover:bg-green-700 border-transparent"
                            onClick={() => handleStatusUpdate("hired")}
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span className="hidden sm:inline">Mark Hired</span>
                          </Button>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg, index) => {
                  const isMe = msg.sender_id === user?.id;
                  const isSequence =
                    index > 0 &&
                    messages[index - 1].sender_id === msg.sender_id;

                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={msg.id}
                      className={cn(
                        "flex w-full",
                        isMe ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[75%] group flex gap-3",
                          isMe ? "flex-row-reverse" : "flex-row"
                        )}
                      >
                        {!isSequence && !isMe && (
                          <div className="w-8 h-8 rounded-full bg-brand-100 flex-shrink-0 flex items-center justify-center text-xs font-bold text-brand-700 mt-1">
                            {activeConversation.other_user.name.charAt(0)}
                          </div>
                        )}
                        {isSequence && !isMe && <div className="w-8" />}

                        <div>
                          <div
                            className={cn(
                              "p-4 shadow-sm text-sm leading-relaxed relative",
                              isMe
                                ? "bg-brand-100 text-neutral-900 rounded-2xl rounded-tr-sm"
                                : "bg-white text-neutral-800 border border-neutral-100 rounded-2xl rounded-tl-sm"
                            )}
                          >
                            <p className="whitespace-pre-wrap">{msg.content}</p>
                          </div>
                          <p
                            className={cn(
                              "text-[10px] text-neutral-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity",
                              isMe ? "text-right pr-1" : "pl-1"
                            )}
                          >
                            {new Date(msg.created_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 bg-white border-t border-neutral-200">
                <form
                  onSubmit={sendMessage}
                  className="relative flex gap-3 items-end"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-10 w-10 p-0 rounded-full text-neutral-400 hover:text-neutral-600"
                  >
                    <Paperclip className="w-5 h-5" />
                  </Button>

                  <div className="flex-1">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="pr-12 py-6 shadow-inner bg-neutral-50 border-neutral-200 focus:bg-white transition-colors"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className={cn(
                      "h-12 w-12 p-0 rounded-xl shadow-md transition-all",
                      !newMessage.trim()
                        ? "bg-neutral-200 text-neutral-400"
                        : "bg-brand-600 text-white hover:bg-brand-700 hover:scale-105"
                    )}
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </form>
                <div className="text-center mt-2">
                  <p className="text-[10px] text-neutral-400">
                    Press <span className="font-medium">Enter</span> to send
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-neutral-400 bg-neutral-50/50 p-8">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-premium mb-6"
              >
                <MessageSquare className="w-10 h-10 text-brand-500" />
              </motion.div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">
                Your Messages
              </h3>
              <p className="text-neutral-500 text-center max-w-xs">
                Select a conversation from the sidebar to start messaging with
                candidates or recruiters.
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
