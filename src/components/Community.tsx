import { useState } from 'react';
import { Search, Bell, Plus, ChevronLeft, ThumbsUp, MessageCircle, Eye, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';

type ViewMode = 'list' | 'detail' | 'write';

interface Post {
  id: number;
  category: string;
  title: string;
  content: string;
  author: string;
  university: string;
  time: string;
  likes: number;
  comments: number;
  views: number;
}

const mockPosts: Post[] = [
  {
    id: 1,
    category: '자유',
    title: '오늘 중간고사 어땠나요?',
    content: '경영학 시험 너무 어려웠어요 ㅠㅠ',
    author: '익명',
    university: '한남대',
    time: '10분 전',
    likes: 12,
    comments: 8,
    views: 156
  },
  {
    id: 2,
    category: '정보',
    title: '도서관 스터디룸 예약 팁 공유',
    content: '매일 9시에 갱신되니까 그 시간에 예약하면 확률 높아요!',
    author: '한남이',
    university: '한남대',
    time: '1시간 전',
    likes: 45,
    comments: 15,
    views: 324
  },
  {
    id: 3,
    category: '질문',
    title: '교양 추천해주세요',
    content: '다음 학기 교양 뭐 들을지 고민중인데 추천 부탁드려요',
    author: '새내기',
    university: '한남대',
    time: '2시간 전',
    likes: 8,
    comments: 23,
    views: 201
  },
  {
    id: 4,
    category: '정보',
    title: '학식 메뉴 공유합니다',
    content: '이번주 학식 메뉴 정보 공유드려요~',
    author: '맛집탐방',
    university: '한남대',
    time: '5시간 전',
    likes: 34,
    comments: 12,
    views: 445
  },
  {
    id: 5,
    category: '자유',
    title: '내일 날씨 좋다던데',
    content: '내일 날씨 좋다고 하니까 산책하기 좋을 것 같아요',
    author: '익명',
    university: '한남대',
    time: '1일 전',
    likes: 19,
    comments: 6,
    views: 287
  }
];

export default function Community() {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('전체');
  const [commentText, setCommentText] = useState('');

  const categories = ['전체', '자유', '정보', '질문', '동아리', '스터디'];

  const filteredPosts = mockPosts.filter(post => 
    filterCategory === '전체' ? true : post.category === filterCategory
  );

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setViewMode('detail');
  };

  if (viewMode === 'write') {
    return (
      <div className="flex flex-col h-full bg-white">
        <header className="flex items-center justify-between p-4 border-b border-gray-200">
          <button onClick={() => setViewMode('list')}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1>글쓰기</h1>
          <Button
            onClick={() => setViewMode('list')}
            variant="ghost"
            className="text-orange-500"
          >
            등록
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div>
            <select className="w-full p-3 border border-gray-300 rounded-lg">
              <option>카테고리 선택</option>
              <option>자유</option>
              <option>정보</option>
              <option>질문</option>
              <option>동아리</option>
              <option>스터디</option>
            </select>
          </div>

          <div>
            <input
              type="text"
              placeholder="제목"
              className="w-full p-3 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <Textarea
              placeholder="내용을 입력하세요"
              className="min-h-[300px] resize-none"
            />
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600">
              • 커뮤니티 이용규칙을 준수해주세요<br />
              • 비방, 욕설 등 부적절한 내용은 제재될 수 있습니다<br />
              • 익명 게시판이지만 학생 인증이 필요합니다
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'detail' && selectedPost) {
    return (
      <div className="flex flex-col h-full bg-white">
        <header className="flex items-center justify-between p-4 border-b border-gray-200">
          <button onClick={() => setViewMode('list')}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1>{selectedPost.category}</h1>
          <div className="w-6"></div>
        </header>

        <div className="flex-1 overflow-y-auto">
          {/* Post Content */}
          <div className="p-4 border-b-8 border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-xs rounded">
                {selectedPost.category}
              </span>
            </div>

            <h1 className="text-xl mb-3">{selectedPost.title}</h1>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="text-sm">{selectedPost.author}</div>
                  <div className="text-xs text-gray-500">{selectedPost.university}</div>
                </div>
              </div>
              <div className="text-xs text-gray-500">{selectedPost.time}</div>
            </div>

            <p className="text-gray-700 mb-4 whitespace-pre-line">{selectedPost.content}</p>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <button className="flex items-center gap-1 text-sm text-gray-600">
                <ThumbsUp className="w-4 h-4" />
                <span>{selectedPost.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-600">
                <MessageCircle className="w-4 h-4" />
                <span>{selectedPost.comments}</span>
              </button>
              <span className="flex items-center gap-1 text-sm text-gray-500">
                <Eye className="w-4 h-4" />
                <span>{selectedPost.views}</span>
              </span>
            </div>
          </div>

          {/* Comments */}
          <div className="p-4">
            <h3 className="mb-3">댓글 {selectedPost.comments}</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">익명{i}</span>
                      <span className="text-xs text-gray-500">{i}시간 전</span>
                    </div>
                    <p className="text-sm text-gray-700">
                      저도 같은 생각이에요! 도움이 되는 정보 감사합니다.
                    </p>
                    <button className="text-xs text-gray-500 mt-1">답글</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comment Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="댓글을 입력하세요"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 p-3 border border-gray-300 rounded-lg"
            />
            <Button className="bg-orange-500 hover:bg-orange-600">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl">커뮤니티</h1>
          <div className="flex items-center gap-4">
            <button>
              <Search className="w-6 h-6" />
            </button>
            <button className="relative">
              <Bell className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-1.5 rounded-full whitespace-nowrap ${
                filterCategory === cat
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Post List */}
      <div className="flex-1 overflow-y-auto">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => handlePostClick(post)}
            className="p-4 border-b border-gray-100 active:bg-gray-50"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-600 rounded">
                {post.category}
              </span>
              <span className="text-xs text-gray-500">{post.time}</span>
            </div>

            <h3 className="mb-1">{post.title}</h3>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{post.content}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{post.author}</span>
                <span>•</span>
                <span>{post.university}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3" />
                  {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  {post.comments}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {post.views}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Write Button */}
      <button
        onClick={() => setViewMode('write')}
        className="fixed bottom-20 right-4 w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
