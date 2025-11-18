export type MarketItem = {
	id: string;
	title: string;
	price: number;
	description?: string;
	type: 'resale' | 'group';
	imageUrl?: string;
	location?: string;
	time?: string;
	likes?: number;
	chats?: number;
	groupInfo?: {
		current: number;
		target: number;
	};
};

export const mockItems: MarketItem[] = [
	{
		id: '1',
		title: '아이패드 프로 11인치 3세대 팝니다',
		price: 550000,
		type: 'resale',
		imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
		location: '한남대 본캠퍼스',
		time: '5분 전',
		likes: 12,
		chats: 3,
	},
	{
		id: '2',
		title: '[공동구매] 에어팟 프로 2세대 같이 구매해요',
		price: 280000,
		type: 'group',
		imageUrl: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
		location: '한남대 본캠퍼스',
		time: '2시간 전',
		likes: 15,
		chats: 9,
		groupInfo: { current: 2, target: 4 },
	},
	{
		id: '3',
		title: '맥북 에어 M1 실버 판매합니다',
		price: 800000,
		type: 'resale',
		imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
		location: '한남대 본캠퍼스',
		time: '1시간 전',
		likes: 24,
		chats: 11,
	},
	{
		id: '4',
		title: '[공동구매] 스타벅스 텀블러 5개 구합니다',
		price: 15000,
		type: 'group',
		imageUrl: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400',
		location: '한남대 본캠퍼스',
		time: '23분 전',
		likes: 8,
		chats: 7,
		groupInfo: { current: 3, target: 5 },
	},
	{
		id: '5',
		title: '전공책 판매 (경영학원론)',
		price: 12000,
		type: 'resale',
		imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400',
		location: '한남대 본캠퍼스',
		time: '3시간 전',
		likes: 5,
		chats: 2,
	},
	{
		id: '6',
		title: '무선 키보드 마우스 세트',
		price: 35000,
		type: 'resale',
		imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
		location: '한남대 본캠퍼스',
		time: '5시간 전',
		likes: 7,
		chats: 4,
	},
];






