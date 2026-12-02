export const templates = [
  { id: 'galaxy', name: 'Galaxy', category: 'Giải ngân hà', description: 'Một hành tinh nhỏ dành riêng cho người bạn thương.' },
  { id: 'birthday', name: 'Sinh nhật ngọt ngào', category: 'Sinh nhật', description: 'Thêm một lời chúc vào chiếc bánh sinh nhật rực rỡ.' },
  { id: 'love', name: 'Thư gửi người thương', category: 'Tình yêu', description: 'Gói lời muốn nói trong một phong thư hồng.' },
] as const;

export type Template = (typeof templates)[number];
