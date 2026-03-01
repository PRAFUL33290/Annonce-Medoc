"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Send, Paperclip, X, FileText, Download, MessageSquare, ChevronLeft, User } from "lucide-react";
import { supabase } from "../lib/supabase";
import type { User as SupabaseUser } from "@supabase/supabase-js";

type Conversation = {
  id: string;
  other_user_email: string;
  other_user_id: string;
  other_user_avatar: string | null;
  last_message: string;
  last_at: string;
  unread: number;
};

type Message = {
  id: string;
  sender_id: string;
  content: string;
  file_url: string | null;
  file_name: string | null;
  created_at: string;
};

export function Messagerie({ currentUser }: { currentUser: SupabaseUser }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [loadingConvs, setLoadingConvs] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // ── Charger les conversations ────────────────────────────────
  const loadConversations = useCallback(async () => {
    setLoadingConvs(true);
    const { data, error } = await supabase
      .from("conversations")
      .select(`
        id,
        user1_id,
        user2_id,
        last_message,
        updated_at,
        messages(count)
      `)
      .or(`user1_id.eq.${currentUser.id},user2_id.eq.${currentUser.id}`)
      .order("updated_at", { ascending: false });

    if (error) { console.error(error); setLoadingConvs(false); return; }

    // Récupérer les infos des autres utilisateurs
    const convs: Conversation[] = await Promise.all(
      (data ?? []).map(async (conv) => {
        const otherId = conv.user1_id === currentUser.id ? conv.user2_id : conv.user1_id;
        const { data: profile } = await supabase
          .from("profiles")
          .select("email, avatar_url")
          .eq("id", otherId)
          .single();

        return {
          id: conv.id,
          other_user_id: otherId,
          other_user_email: profile?.email ?? otherId.slice(0, 8) + "...",
          other_user_avatar: profile?.avatar_url ?? null,
          last_message: conv.last_message ?? "Nouvelle conversation",
          last_at: conv.updated_at,
          unread: 0,
        };
      })
    );

    setConversations(convs);
    setLoadingConvs(false);
  }, [currentUser.id]);

  useEffect(() => { loadConversations(); }, [loadConversations]);

  // ── Charger les messages d'une conversation ──────────────────
  async function loadMessages(conv: Conversation) {
    setActiveConv(conv);
    setLoadingMsgs(true);
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conv.id)
      .order("created_at", { ascending: true });

    if (!error) setMessages(data ?? []);
    setLoadingMsgs(false);
  }

  // ── Realtime — écoute des nouveaux messages ──────────────────
  useEffect(() => {
    if (!activeConv) return;

    const channel = supabase
      .channel(`conv-${activeConv.id}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${activeConv.id}` },
        (payload) => {
          setMessages(prev => {
            if (prev.find(m => m.id === payload.new.id)) return prev;
            return [...prev, payload.new as Message];
          });
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [activeConv]);

  // ── Auto-scroll ──────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Envoi d'un message ───────────────────────────────────────
  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!activeConv || (!text.trim() && !file)) return;

    setSending(true);
    let fileUrl: string | null = null;
    let fileName: string | null = null;

    try {
      // Upload fichier si présent
      if (file) {
        const path = `messages/${activeConv.id}/${Date.now()}-${file.name}`;
        const { error: uploadErr } = await supabase.storage
          .from("chat-files")
          .upload(path, file);
        if (uploadErr) throw uploadErr;
        const { data } = supabase.storage.from("chat-files").getPublicUrl(path);
        fileUrl = data.publicUrl;
        fileName = file.name;
      }

      // Insérer le message
      const { error: msgErr } = await supabase.from("messages").insert({
        conversation_id: activeConv.id,
        sender_id: currentUser.id,
        content: text.trim(),
        file_url: fileUrl,
        file_name: fileName,
      });
      if (msgErr) throw msgErr;

      // Mettre à jour la conv
      await supabase
        .from("conversations")
        .update({ last_message: text.trim() || `📎 ${fileName}`, updated_at: new Date().toISOString() })
        .eq("id", activeConv.id);

      setText("");
      setFile(null);
    } catch (err) {
      console.error("Erreur envoi:", err);
      alert("Erreur lors de l'envoi du message");
    } finally {
      setSending(false);
    }
  }

  const initiale = (email: string) => email.charAt(0).toUpperCase();
  const isImage = (name: string) => /\.(jpg|jpeg|png|gif|webp)$/i.test(name);

  // ─────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────
  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden" style={{ height: "calc(100vh - 240px)", minHeight: "500px" }}>
      <div className="flex h-full">

        {/* ── Liste des conversations ── */}
        <div className={`${activeConv ? "hidden lg:flex" : "flex"} flex-col w-full lg:w-72 border-r border-[#E5E5E5] shrink-0`}>
          <div className="px-5 py-4 border-b border-[#E5E5E5]">
            <h2 className="font-extrabold text-[#2B2B2B]">Messages</h2>
          </div>

          {loadingConvs ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="w-6 h-6 border-3 border-[#FF6E14]/30 border-t-[#FF6E14] rounded-full animate-spin" />
            </div>
          ) : conversations.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <MessageSquare className="w-10 h-10 text-[#E5E5E5] mb-3" />
              <p className="text-sm font-semibold text-[#2B2B2B] mb-1">Aucune conversation</p>
              <p className="text-xs text-[#6B6B6B]">Contactez un vendeur depuis une annonce pour démarrer</p>
            </div>
          ) : (
            <ul className="flex-1 overflow-y-auto divide-y divide-[#E5E5E5]">
              {conversations.map(conv => (
                <li key={conv.id}>
                  <button
                    onClick={() => loadMessages(conv)}
                    className={`w-full flex items-center gap-3 px-5 py-4 hover:bg-[#F6F6F6] transition-colors text-left ${activeConv?.id === conv.id ? "bg-[#FF6E14]/5 border-l-2 border-[#FF6E14]" : ""}`}
                  >
                    {/* Avatar */}
                    {conv.other_user_avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={conv.other_user_avatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6E14] to-[#FF8534] flex items-center justify-center text-white font-bold shrink-0">
                        {initiale(conv.other_user_email)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#2B2B2B] truncate text-sm">{conv.other_user_email}</p>
                      <p className="text-xs text-[#6B6B6B] truncate">{conv.last_message}</p>
                    </div>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 bg-[#FF6E14] rounded-full text-white text-xs flex items-center justify-center font-bold shrink-0">
                        {conv.unread}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Zone de chat ── */}
        {activeConv ? (
          <div className="flex-1 flex flex-col h-full min-w-0">
            {/* Header conv */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E5E5] bg-white">
              <button onClick={() => setActiveConv(null)} className="lg:hidden p-1 text-[#6B6B6B] hover:text-[#FF6E14]">
                <ChevronLeft className="w-5 h-5" />
              </button>
              {activeConv.other_user_avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={activeConv.other_user_avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
              ) : (
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6E14] to-[#FF8534] flex items-center justify-center text-white font-bold text-sm">
                  {initiale(activeConv.other_user_email)}
                </div>
              )}
              <div>
                <p className="font-semibold text-[#2B2B2B] text-sm">{activeConv.other_user_email}</p>
                <p className="text-xs text-green-500 font-medium">En ligne</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#F6F6F6]">
              {loadingMsgs ? (
                <div className="flex items-center justify-center h-full">
                  <div className="w-6 h-6 border-2 border-[#FF6E14]/30 border-t-[#FF6E14] rounded-full animate-spin" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <MessageSquare className="w-10 h-10 text-[#E5E5E5] mb-3" />
                  <p className="text-sm text-[#6B6B6B]">Commencez la conversation !</p>
                </div>
              ) : (
                messages.map(msg => {
                  const isMine = msg.sender_id === currentUser.id;
                  return (
                    <div key={msg.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
                      {!isMine && (
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FF6E14] to-[#FF8534] flex items-center justify-center text-white text-xs font-bold mr-2 shrink-0 mt-1">
                          {initiale(activeConv.other_user_email)}
                        </div>
                      )}
                      <div className={`max-w-[70%] space-y-1`}>
                        {/* Fichier joint */}
                        {msg.file_url && msg.file_name && (
                          <div className={`rounded-2xl overflow-hidden border ${isMine ? "border-[#FF6E14]/30" : "border-[#E5E5E5]"}`}>
                            {isImage(msg.file_name) ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={msg.file_url} alt={msg.file_name} className="max-w-full max-h-48 object-cover" />
                            ) : (
                              <a
                                href={msg.file_url}
                                target="_blank"
                                rel="noreferrer"
                                className={`flex items-center gap-2 px-4 py-3 ${isMine ? "bg-[#FF6E14] text-white" : "bg-white"}`}
                              >
                                <FileText className="w-4 h-4 shrink-0" />
                                <span className="text-sm truncate">{msg.file_name}</span>
                                <Download className="w-3.5 h-3.5 shrink-0 ml-auto" />
                              </a>
                            )}
                          </div>
                        )}
                        {/* Texte */}
                        {msg.content && (
                          <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                            isMine
                              ? "bg-[#FF6E14] text-white rounded-tr-sm"
                              : "bg-white text-[#2B2B2B] border border-[#E5E5E5] rounded-tl-sm"
                          }`}>
                            {msg.content}
                          </div>
                        )}
                        <p className={`text-[10px] text-[#6B6B6B] ${isMine ? "text-right" : ""}`}>
                          {new Date(msg.created_at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* Prévisualisation fichier */}
            {file && (
              <div className="px-5 py-2 bg-white border-t border-[#E5E5E5] flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#FF6E14]/10 text-[#FF6E14] px-3 py-1.5 rounded-lg text-sm flex-1">
                  {isImage(file.name) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={URL.createObjectURL(file)} alt="" className="w-6 h-6 rounded object-cover" />
                  ) : (
                    <FileText className="w-4 h-4 shrink-0" />
                  )}
                  <span className="truncate">{file.name}</span>
                  <span className="text-xs text-[#FF6E14]/70 shrink-0">({(file.size / 1024).toFixed(0)} Ko)</span>
                </div>
                <button onClick={() => setFile(null)} className="text-[#6B6B6B] hover:text-red-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Formulaire d'envoi */}
            <form onSubmit={sendMessage} className="px-5 py-4 border-t border-[#E5E5E5] bg-white flex items-end gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2.5 rounded-xl text-[#6B6B6B] hover:text-[#FF6E14] hover:bg-[#FF6E14]/10 transition-colors shrink-0"
                title="Joindre un fichier"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.zip"
                onChange={e => setFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />

              <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Écrire un message..."
                className="flex-1 h-10 px-4 rounded-xl bg-[#F6F6F6] border border-[#E5E5E5] focus:outline-none focus:border-[#FF6E14] text-sm"
              />

              <button
                type="submit"
                disabled={sending || (!text.trim() && !file)}
                className="w-10 h-10 flex items-center justify-center bg-[#FF6E14] hover:bg-[#e55e00] disabled:bg-[#FF6E14]/40 text-white rounded-xl transition-colors shrink-0"
              >
                {sending ? (
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Placeholder desktop quand aucune conv sélectionnée */
          <div className="hidden lg:flex flex-1 flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 bg-[#F6F6F6] rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="w-7 h-7 text-[#6B6B6B]" />
            </div>
            <h3 className="font-extrabold text-[#2B2B2B] mb-2">Sélectionnez une conversation</h3>
            <p className="text-sm text-[#6B6B6B]">Choisissez une conversation dans la liste à gauche</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Bouton "Contacter le vendeur" (utilisé dans la page annonce)
// ─────────────────────────────────────────────────────────────
export async function startConversation(
  currentUserId: string,
  otherUserId: string,
  annonceId?: string
): Promise<string | null> {
  // Vérifier si une conversation existe déjà
  const { data: existing } = await supabase
    .from("conversations")
    .select("id")
    .or(
      `and(user1_id.eq.${currentUserId},user2_id.eq.${otherUserId}),and(user1_id.eq.${otherUserId},user2_id.eq.${currentUserId})`
    )
    .maybeSingle();

  if (existing) return existing.id;

  // Créer une nouvelle conversation
  const { data, error } = await supabase
    .from("conversations")
    .insert({
      user1_id: currentUserId,
      user2_id: otherUserId,
      annonce_id: annonceId ?? null,
      last_message: null,
    })
    .select("id")
    .single();

  if (error) { console.error(error); return null; }
  return data.id;
}

// Petit composant User icon pour cas hors-auth
export function UserIcon() {
  return <User className="w-5 h-5" />;
}
