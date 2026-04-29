import { useState, useEffect } from 'react';
import { Send, X, Info, ChevronDown, ChevronUp, Flag, Ban, Check, CheckCheck, Clock, AlertCircle } from 'lucide-react';
import { UserProfilePanel } from './UserProfilePanel';
import { ReportBlockModal } from './ReportBlockModal';

interface MatchedUser {
  id: number;
  name: string;
  age: number;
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
        return <CheckCheck className="w-3 h-3 text-pink-400" />;
      case 'failed':
        return <AlertCircle className="w-3 h-3 text-red-400" />;
      default:
        return null;
    }
  };

  if (!selectedUser) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <Info className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-gray-900 mb-2">대화를 시작할 상대를 선택해주세요</h3>
        <p className="text-gray-500 text-sm">
          왼쪽 목록에서 매칭된 상대를 선택하세요
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col h-full">
        {/* Top Bar */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 -ml-2 transition-colors flex-1"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-300 to-purple-300 flex items-center justify-center text-white flex-shrink-0">
                {selectedUser.name}
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-gray-900 flex items-center gap-2">
                  {selectedUser.name}
                  {showProfile ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  )}
                </h3>
                <p className="text-gray-500 text-sm">{selectedUser.age}세</p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowReportModal(true)}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                title="신고 / 차단"
              >
                <Flag className="w-5 h-5" />
              </button>
              <button
                onClick={onExit}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                title="나가기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Expandable Profile Panel */}
          {showProfile && (
            <UserProfilePanel
              user={selectedUser}
              onReport={() => setShowReportModal(true)}
            />
          )}
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div key={message.id}>
                {/* Date Separator */}
                {shouldShowDateSeparator(index) && (
                  <div className="flex items-center justify-center my-4">
                    <div className="bg-gray-200 px-3 py-1 rounded-full text-xs text-gray-600">
                      {getDateSeparator(message.date)}
                    </div>
                  </div>
                )}

                {/* Message Bubble */}
                <div
                  className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex flex-col max-w-[70%]">
                    <div
                      className={`${
                        message.sender === 'me'
                          ? 'bg-pink-500 text-white'
                          : 'bg-white text-gray-800 border border-gray-200'
                      } rounded-2xl px-4 py-2.5 shadow-sm`}
                    >
                      <p className="leading-relaxed break-words">{message.text}</p>
                    </div>
                    <div
                      className={`flex items-center gap-1 mt-1 text-xs ${
                        message.sender === 'me' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span className="text-gray-500">{message.timestamp}</span>
                      {message.sender === 'me' && (
                        <>
                          {message.status === 'read' && (
                            <span className="text-pink-500 ml-1">읽음</span>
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
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl px-4 py-2.5 shadow-sm">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="메시지를 입력하세요..."
              className="flex-1 px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200 text-gray-800"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className={`p-3 rounded-full transition-all ${
                inputValue.trim()
                  ? 'bg-pink-500 text-white hover:bg-pink-600 shadow-md hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <ReportBlockModal
        open={showReportModal}
        onOpenChange={setShowReportModal}
        userName={selectedUser.name}
      />
    </>
  );
}
