export interface AwardItem {
  id: string;
  title: string;
  description: string;
  source: string;
  date: string;
}

export interface AwardYear {
  year: string;
  items: readonly AwardItem[];
}
