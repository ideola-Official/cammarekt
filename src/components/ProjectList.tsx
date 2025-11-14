import { useState } from 'react';
import { ChevronLeft, Search, SlidersHorizontal } from 'lucide-react';

type CategoryType = 'design' | 'marketing' | 'it' | 'video' | 'writing' | 'translation';

interface ProjectListProps {
  category: CategoryType;
  onBack: () => void;
  onProjectClick: (projectId: number) => void;
}

const categoryNames: Record<CategoryType, string> = {
  design: '디자인',
  marketing: '마케팅',
  it: 'IT·프로그래밍',
  video: '영상·사진·음향',
  writing: '문서·글쓰기',
  translation: '번역·통역'
};

const mockProjects = [
  {
    id: 1,
    category: '디자인',
    title: '로고 디자인 작업 의뢰합니다',
    description: '창업 동아리 로고 디자인을 부탁드립니다. 심플하고 모던한 느낌으로 제작해주세요.',
    budget: '50,000원 ~',
    proposals: 3,
    time: '5시간 전',
    verified: true
  },
  {
    id: 2,
    category: '디자인',
    title: '인스타그램 피드 디자인',
    description: '카페 인스타그램 계정의 통일된 피드 디자인이 필요합니다.',
    budget: '100,000원 ~',
    proposals: 7,
    time: '1일 전',
    verified: true
  },
  {
    id: 3,
    category: '디자인',
    title: '명함 디자인 제작',
    description: '개인 명함 디자인을 의뢰합니다. 깔끔한 스타일 선호합니다.',
    budget: '30,000원 ~',
    proposals: 5,
    time: '2일 전',
    verified: false
  },
  {
    id: 4,
    category: '디자인',
    title: '행사 포스터 디자인',
    description: '학교 축제 포스터 디자인이 필요합니다. A3 사이즈로 제작 부탁드립니다.',
    budget: '80,000원 ~',
    proposals: 12,
    time: '3일 전',
    verified: true
  },
  {
    id: 5,
    category: '디자인',
    title: '유튜브 썸네일 제작',
    description: '유튜브 채널의 썸네일을 정기적으로 제작해주실 분을 찾습니다.',
    budget: '협의',
    proposals: 8,
    time: '4일 전',
    verified: false
  }
];

export default function ProjectList({ category, onBack, onProjectClick }: ProjectListProps) {
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-3 p-4">
          <button onClick={onBack}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="flex-1">{categoryNames[category]}</h1>
          <button>
            <Search className="w-6 h-6" />
          </button>
        </div>

        {/* Filter & Sort */}
        <div className="flex items-center justify-between px-4 pb-3">
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('latest')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                sortBy === 'latest'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              최신순
            </button>
            <button
              onClick={() => setSortBy('popular')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                sortBy === 'popular'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              인기순
            </button>
          </div>
          <button className="flex items-center gap-1 text-sm text-gray-600">
            <SlidersHorizontal className="w-4 h-4" />
            필터
          </button>
        </div>
      </header>

      {/* Project List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-3">
          {mockProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onProjectClick(project.id)}
              className="border border-gray-200 rounded-lg p-4 active:bg-gray-50"
            >
              {/* Header */}
              <div className="flex items-start gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-600 rounded">
                  {project.category}
                </span>
                {project.verified && (
                  <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-600 rounded">
                    학생인증
                  </span>
                )}
                <span className="text-xs text-gray-500 ml-auto">{project.time}</span>
              </div>

              {/* Title */}
              <h3 className="mb-2">{project.title}</h3>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {project.description}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="text-orange-500">{project.budget}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span>제안 {project.proposals}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
