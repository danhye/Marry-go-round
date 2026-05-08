import { useState, useEffect } from 'react';
import { Send, X, Info, ChevronDown, ChevronUp, Flag, Ban, Check, CheckCheck, Clock, AlertCircle } from 'lucide-react';
import { UserProfilePanel } from './UserProfilePanel';
import { ReportBlockModal } from './ReportBlockModal';

interface MatchedUser {
  id: number;
  name: string;
  age: number;
  image: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface ChatWindowProps {
  selectedUser?: MatchedUser;
  onExit: () => void;
}

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  timestamp: string;
  date: string;
  status?: 'sending' | 'sent' | 'read' | 'failed';
}

const mockMessages: Message[] = [
  {
    id: 1,
    text: '안녕하세요! 만나서 반가워요 😊',
    sender: 'other',
    timestamp: '오후 2:30',
    date: '2026-04-28',
    status: 'read',
  },
  {
    id: 2,
    text: '안녕하세요! 반갑습니다',
    sender: 'me',
    timestamp: '오후 2:31',
    date: '2026-04-28',
    status: 'read',
  },
  {
    id: 3,
    text: '소개팅 세션 정말 재미있었어요. 다음에 또 대화 나누고 싶어서 메시지 보냈어요',
    sender: 'other',
    timestamp: '오후 2:32',
    date: '2026-04-28',
    status: 'read',
  },
  {
    id: 4,
    text: '저도요! 대화 나누면서 정말 즐거웠어요',
    sender: 'me',
    timestamp: '오후 2:33',
    date: '2026-04-29',
    status: 'read',
  },
  {
    id: 5,
    text: '주말에 시간 되시면 커피 한잔 어떠세요?',
    sender: 'other',
    timestamp: '오후 2:35',
    date: '2026-04-29',
    status: 'read',
  },
];

export function ChatWindow({ selectedUser, onExit }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Simulate typing indicator
  useEffect(() => {
    if (selectedUser) {
      const timer = setTimeout(() => {
        setIsTyping(Math.random() > 0.7);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [messages, selectedUser]);

  const handleSend = () => {
    if (inputValue.trim() && selectedUser) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: inputValue,
        sender: 'me',
        timestamp: '방금',
        date: '2026-04-29',
        status: 'sending',
      };
      setMessages([...messages, newMessage]);
      setInputValue('');

      // Simulate message sending
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === newMessage.id ? { ...msg, status: 'sent' } : msg
          )
        );
      }, 500);

      // Simulate read receipt
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === newMessage.id ? { ...msg, status: 'read' } : msg
          )
        );
      }, 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getDateSeparator = (date: string) => {
    const today = '2026-04-29';
    const yesterday = '2026-04-28';

    if (date === today) return '오늘';
    if (date === yesterday) return '어제';
    return date;
  };

  const shouldShowDateSeparator = (index: number) => {
    if (index === 0) return true;
    return messages[index].date !== messages[index - 1].date;
  };

  const getMessageStatus = (status?: string) => {
    switch (status) {
      case 'sending':
        return <Clock className="w-3 h-3 text-gray-400" />;
      case 'sent':
        return <Check className="w-3 h-3 text-gray-400" />;
      case 'read':
        return <CheckCheck className="w-3 h-3 text-primary-400" />;
      case 'failed':
        return <AlertCircle className="w-3 h-3 text-red-400" />;
      default:
        return null;
    }
  };

  if (!selectedUser) {
    return (
      <section className="hidden md:flex flex-col w-2/3 bg-surface-container-lowest h-full relative items-center justify-center text-center p-8 border-l border-zinc-200">
        <div className="w-20 h-20 rounded-full bg-surface-variant flex items-center justify-center mb-4">
          <span className="material-symbols-outlined text-4xl text-zinc-400">forum</span>
        </div>
        <h3 className="text-on-surface font-headline-md mb-2">대화를 시작할 상대를 선택해주세요</h3>
        <p className="text-on-surface-variant font-body-md text-sm">
          왼쪽 목록에서 매칭된 상대를 선택하세요
        </p>
      </section>
    );
  }

  return (
    <>
      <section className="hidden md:flex flex-col w-2/3 bg-surface-container-lowest h-full relative border-l border-zinc-200 overflow-hidden">
        {/* Chat Header */}
        <div className="h-[84px] px-6 border-b border-zinc-200 flex justify-between items-center bg-white w-full z-20 shrink-0">
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-4 hover:opacity-80 transition-opacity"
          >
            <img
              src={selectedUser.image}
              alt={`${selectedUser.name} 프로필`}
              className="w-10 h-10 rounded-full object-cover object-top border-2 border-white flex-shrink-0 shadow-sm"
            />
            <div className="text-left">
              <h2 className="font-label-md text-label-md text-on-surface flex items-center gap-1">
                {selectedUser.name}
                {showProfile ? (
                  <ChevronUp className="w-4 h-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                )}
              </h2>
              <span className="font-body-md text-xs text-on-surface-variant">Active now</span>
            </div>
          </button>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setShowReportModal(true)}
              className="p-2 rounded-full hover:bg-zinc-100 transition-colors text-on-surface-variant"
            >
              <Flag className="w-5 h-5" />
            </button>
            <button 
              onClick={onExit}
              className="p-2 rounded-full hover:bg-zinc-100 transition-colors text-on-surface-variant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Expandable Profile Panel */}
        {showProfile && (
          <div className="absolute top-[72px] w-full z-10 bg-white border-b border-zinc-200 shadow-sm">
            <UserProfilePanel
              user={selectedUser}
              onReport={() => setShowReportModal(true)}
            />
          </div>
        )}

        {/* Chat Messages Area */}
        <div className="flex-grow overflow-y-auto p-6 bg-zinc-50/50 flex flex-col gap-6 z-10">
          {messages.map((message, index) => (
            <div key={message.id}>
              {/* Date Separator */}
              {shouldShowDateSeparator(index) && (
                <div className="text-center my-4">
                  <span className="bg-zinc-100 text-on-surface-variant text-xs font-body-md py-1 px-3 rounded-full">
                    {getDateSeparator(message.date)}
                  </span>
                </div>
              )}

              {/* Message Bubble */}
              <div className={`flex items-end gap-3 max-w-[80%] ${message.sender === 'me' ? 'self-end flex-row-reverse ml-auto' : ''}`}>
                {message.sender === 'other' && (
                  <img
                    src={selectedUser.image}
                    alt={`${selectedUser.name} 프로필`}
                    className="w-8 h-8 rounded-full object-cover object-top border border-white flex-shrink-0 shadow-sm"
                  />
                )}
                
                <div 
                  className={`${
                    message.sender === 'me' 
                      ? 'bg-primary-600 rounded-2xl rounded-br-sm text-white shadow-sm shadow-primary-600/20' 
                      : 'bg-white rounded-2xl rounded-bl-sm text-on-surface border border-zinc-200 shadow-sm'
                  } p-4`}
                >
                  <p className="font-body-md text-body-md leading-relaxed break-words">{message.text}</p>
                  
                  <div className={`flex items-center gap-1 mt-1 text-[10px] ${message.sender === 'me' ? 'text-primary-100 justify-end' : 'text-on-surface-variant justify-end'}`}>
                    <span>{message.timestamp}</span>
                    {message.sender === 'me' && (
                      <>
                        {message.status === 'read' && (
                          <span className="text-white ml-1">읽음</span>
                        )}
                        {getMessageStatus(message.status)}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-end gap-3 max-w-[80%]">
              <img
                src={selectedUser.image}
                alt={`${selectedUser.name} 프로필`}
                className="w-8 h-8 rounded-full object-cover object-top border border-white flex-shrink-0 shadow-sm"
              />
              <div className="bg-white rounded-2xl rounded-bl-sm border border-zinc-200 p-4 shadow-sm">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Input Area */}
        <div className="p-4 px-6 border-t border-zinc-200 bg-surface-container-lowest w-full z-20 shrink-0 sticky bottom-0">
          <div className="flex items-center gap-3">
            <button className="p-2 text-on-surface-variant hover:text-primary-600 transition-colors">
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <div className="flex-grow relative">
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..." 
                className="w-full pl-4 pr-12 py-3 bg-surface border border-zinc-200 rounded-full font-body-md text-body-md focus:outline-none focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-on-surface-variant hover:text-primary-600 transition-colors">
                <span className="material-symbols-outlined text-xl">sentiment_satisfied</span>
              </button>
            </div>
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className={`p-3 rounded-full transition-colors shadow-sm flex items-center justify-center ${
                inputValue.trim()
                  ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-primary-600/20'
                  : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined text-xl">send</span>
            </button>
          </div>
        </div>
      </section>

      <ReportBlockModal
        open={showReportModal}
        onOpenChange={setShowReportModal}
        userName={selectedUser.name}
      />
    </>
  );
}
