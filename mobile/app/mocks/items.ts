export type MarketItem = {
	id: string;
	title: string;
	price: number;
	description?: string;
};

export const mockItems: MarketItem[] = Array.from({ length: 20 }).map((_, i) => ({
	id: `${i + 1}`,
	title: `캠핑용품 ${i + 1}`,
	price: (i + 1) * 10000,
	description: `캠핑용품 ${i + 1}의 상세 설명입니다.`,
}));






