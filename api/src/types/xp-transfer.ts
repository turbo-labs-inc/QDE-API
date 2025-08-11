export interface XpTransfer {
  id: string; // uuid
  work_item_id?: string | null; // uuid - links to work item
  user_id?: string | null; // uuid - user receiving the XP
  xp_amount?: number | null;
  transfer_type?: string | null;
  status?: string | null;
  description?: string | null;
  changed_at?: string | null; // timestamp with time zone
  created_at?: string | null; // timestamp with time zone
  updated_at?: string | null; // timestamp with time zone
}

export interface CreateXpTransferDto {
  work_item_id?: string | null;
  user_id?: string | null;
  xp_amount?: number | null;
  transfer_type?: string | null;
  status?: string | null;
  description?: string | null;
  changed_at?: string | null;
}

export interface UpdateXpTransferDto extends Partial<CreateXpTransferDto> {}

// View types for enriched data
export interface XpTransferWithDetails extends XpTransfer {
  work_item_summary?: string;
  user_name?: string;
}