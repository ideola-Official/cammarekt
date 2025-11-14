import { ChevronLeft, Share2, Heart, Clock, Eye, MapPin } from 'lucide-react';
import { Button } from './ui/button';

interface ProjectDetailProps {
  projectId: number;
  onBack: () => void;
}

export default function ProjectDetail({ projectId, onBack }: ProjectDetailProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-200">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-4">
          <button>
            <Heart className="w-6 h-6" />
          </button>
          <button>
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs px-2 py-1 bg-orange-100 text-orange-600 rounded">디자인</span>
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded">학생인증</span>
            <span className="text-xs px-2 py-1 bg-green-100 text-green-600 rounded">진행중</span>
          </div>

          {/* Title */}
          <h1 className="text-xl mb-3">로고 디자인 작업 의뢰합니다</h1>

          {/* Meta Info */}
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4 pb-4 border-b border-gray-200">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              5시간 전
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              243
            </span>
            <span>•</span>
            <span>제안 3</span>
          </div>

          {/* Client Info */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span>이한남</span>
                  <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-600 rounded">
                    학생인증
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <MapPin className="w-3 h-3" />
                  한남대학교
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">평점</div>
                <div className="text-orange-500">⭐ 4.8</div>
              </div>
            </div>
            <div className="flex gap-4 text-sm text-gray-600">
              <div>
                <span className="text-gray-500">등록 프로젝트</span> 5건
              </div>
              <div>
                <span className="text-gray-500">완료율</span> 100%
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="mb-6">
            <h3 className="mb-3">프로젝트 상세</h3>
            
            <div className="space-y-4">
              <div>
                <div className="text-sm text-gray-500 mb-1">예산</div>
                <div className="text-orange-500">50,000원 ~ 100,000원</div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-1">작업 기간</div>
                <div>1주일</div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-1">모집 마감</div>
                <div>2025년 11월 20일</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <h3 className="mb-3">프로젝트 설명</h3>
            <div className="text-gray-700 whitespace-pre-line">
              창업 동아리 로고 디자인을 부탁드립니다.
              
              <br/><br/>

              <span className="block mb-2">【요구사항】</span>
              • 심플하고 모던한 느낌<br/>
              • AI, PNG 파일 모두 제공<br/>
              • 수정 2회 포함<br/>
              • 명함 및 굿즈 제작에 활용 가능한 디자인
              
              <br/><br/>

              <span className="block mb-2">【레퍼런스】</span>
              스타트업 로고 스타일을 선호합니다.
              간결하면서도 기억에 남는 디자인을 원합니다.
              
              <br/><br/>

              관심있으신 분들은 포트폴리오와 함께 제안 부탁드립니다!
            </div>
          </div>

          {/* Required Skills */}
          <div className="mb-6">
            <h3 className="mb-3">필요 기술</h3>
            <div className="flex flex-wrap gap-2">
              {['일러스트레이터', '포토샵', '로고 디자인', '브랜딩'].map((skill) => (
                <span key={skill} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Proposals Preview */}
          <div className="mb-6">
            <h3 className="mb-3">받은 제안 (3)</h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <div className="flex-1">
                      <div className="text-sm">김디자인</div>
                      <div className="text-xs text-gray-500">디자인 전문</div>
                    </div>
                    <div className="text-xs text-orange-500">⭐ 4.9</div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    로고 디자인 경력 3년입니다. 포트폴리오 확인 부탁드립니다.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1">
            문의하기
          </Button>
          <Button className="flex-1 bg-orange-500 hover:bg-orange-600">
            제안하기
          </Button>
        </div>
      </div>
    </div>
  );
}
