// Generated from the live Supabase schema (project wsjtdiuhquzlswsjdlrn). Regenerate after schema changes:
//   npx supabase gen types typescript --project-id wsjtdiuhquzlswsjdlrn > lib/supabase/database.types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Required extends keyof Row> = {
  Row: Row;
  Insert: Pick<Row, Required> & Partial<Omit<Row, Required>>;
  Update: Partial<Row>;
  Relationships: { foreignKeyName: string; columns: string[]; isOneToOne: boolean; referencedRelation: string; referencedColumns: string[] }[];
};

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.1" };
  public: {
    Tables: {
      affiliate_links: Table<
        {
          created_at: string;
          cta_kind: string;
          ends_at: string | null;
          id: string;
          is_active: boolean;
          market_code: string;
          priority: number;
          product_slug: string;
          program_id: string | null;
          starts_at: string | null;
          subid_param: string;
          tracking_url: string;
        },
        "market_code" | "product_slug" | "tracking_url"
      >;
      affiliate_programs: Table<
        {
          contact: string | null;
          cookie_days: number | null;
          created_at: string;
          id: string;
          name: string;
          network: string;
          payout_notes: string | null;
          restrictions: Json;
          terms_url: string | null;
        },
        "name" | "network"
      >;
      audit_log: Table<
        { action: string; actor_id: string | null; created_at: string; diff: Json | null; id: string; row_id: string | null; table_name: string },
        "action" | "table_name"
      >;
      categories: Table<
        {
          buyers_guide_md: string | null;
          created_at: string;
          description: string | null;
          group: string;
          icon: string | null;
          id: string;
          intro: string | null;
          name: string;
          seo_description: string | null;
          seo_title: string | null;
          short_name: string;
          slug: string;
          sort: number;
          status: string;
          updated_at: string;
        },
        "group" | "name" | "short_name" | "slug"
      >;
      contact_messages: Table<
        { created_at: string; email: string; id: string; message: string; name: string; topic: string },
        "email" | "message" | "name" | "topic"
      >;
      conversions: Table<
        {
          action_id: string | null;
          amount: number | null;
          click_id: string | null;
          created_at: string;
          currency: string | null;
          event_type: string | null;
          id: string;
          network: string;
          occurred_at: string | null;
          raw: Json | null;
          status: string | null;
        },
        "network"
      >;
      markets: Table<{ code: string; currency: string; locale: string; name: string }, "code" | "currency" | "locale" | "name">;
      newsletter_subscribers: Table<
        {
          confirmed_at: string | null;
          consent_at: string;
          consent_text: string;
          consent_type: string;
          created_at: string;
          email: string;
          id: string;
          market_code: string | null;
          source_path: string | null;
          unsubscribed_at: string | null;
        },
        "consent_text" | "consent_type" | "email"
      >;
      outbound_clicks: Table<
        {
          created_at: string;
          device: string | null;
          geo_country: string | null;
          geo_region: string | null;
          id: string;
          ip_hash: string | null;
          is_affiliate: boolean;
          is_bot: boolean;
          link_id: string | null;
          market_code: string | null;
          page_path: string | null;
          placement: string | null;
          product_slug: string;
          referrer_host: string | null;
        },
        "product_slug"
      >;
      pricing_plan_history: Table<
        { amount: number | null; currency: string; id: string; per_person: number | null; plan_id: string; recorded_at: string },
        "currency" | "plan_id"
      >;
      pricing_plans: Table<
        {
          amount: number | null;
          billing: string | null;
          created_at: string;
          currency: string;
          highlights: string[];
          id: string;
          market_code: string;
          name: string;
          per_person: number | null;
          product_id: string;
          sort: number;
          source_url: string | null;
          unit: string;
          updated_at: string;
          verified_at: string | null;
        },
        "currency" | "market_code" | "name" | "product_id" | "unit"
      >;
      product_categories: Table<{ category_id: string; is_primary: boolean; product_id: string }, "category_id" | "product_id">;
      product_scores: Table<
        { criterion: string; methodology_version: string; product_id: string; rationale: string | null; score: number },
        "criterion" | "product_id" | "score"
      >;
      products: Table<
        {
          about: string | null;
          best_for: string | null;
          company_size: string | null;
          cons: string[];
          created_at: string;
          demo_available: boolean;
          deployment: string[];
          free_trial: boolean;
          free_version: boolean;
          french_ui: boolean;
          id: string;
          last_tested_at: string | null;
          last_verified_at: string | null;
          logo_path: string | null;
          markets: string[];
          name: string;
          our_take: string | null;
          pricing_model: string | null;
          pricing_status: string;
          pros: string[];
          review_body_md: string | null;
          search: unknown;
          slug: string;
          status: string;
          tagline: string | null;
          testing_method: string;
          updated_at: string;
          vendor_id: string | null;
          verdict: string | null;
          website_url: string | null;
          who_for: string[];
          who_skip: string[];
        },
        "name" | "slug"
      >;
      profiles: Table<
        {
          company_size: string | null;
          country: string | null;
          created_at: string;
          display_name: string | null;
          industry: string | null;
          job_title: string | null;
          linkedin_verified: boolean;
          region: string | null;
          role: string;
          updated_at: string;
          user_id: string;
        },
        "user_id"
      >;
      saved_products: Table<{ created_at: string; product_slug: string; user_id: string }, "product_slug" | "user_id">;
      shortlist_submissions: Table<
        { answers: Json; consent: Json | null; created_at: string; email: string | null; id: string; market_code: string | null; recommended: string[] },
        "answers"
      >;
      user_reviews: Table<
        {
          body: string | null;
          company_size: string | null;
          cons: string;
          country: string | null;
          created_at: string;
          id: string;
          incentive_disclosed: boolean;
          industry: string | null;
          likelihood_to_recommend: number | null;
          moderation: string;
          overall: number;
          product_slug: string;
          pros: string;
          published_at: string | null;
          ratings: Json;
          region: string | null;
          role_in_purchase: string | null;
          switched_from: string | null;
          title: string;
          updated_at: string;
          usage_duration: string | null;
          user_id: string | null;
          verification: string;
          source: string;
          source_label: string | null;
          source_url: string | null;
          reviewer_name: string | null;
          reviewer_title: string | null;
          reviewed_at: string | null;
          external_ref: string | null;
          created_by: string | null;
          import_batch_id: string | null;
        },
        "cons" | "overall" | "product_slug" | "pros" | "ratings" | "title"
      >;
      review_import_batches: Table<
        { id: string; created_by: string | null; file_name: string | null; source_label: string | null; row_count: number; attested: boolean; created_at: string },
        "attested"
      >;
      vendors: Table<
        { created_at: string; founded_year: number | null; hq: string | null; id: string; name: string; updated_at: string; website: string | null },
        "name"
      >;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

type PublicTables = Database["public"]["Tables"];
export type Tables<T extends keyof PublicTables> = PublicTables[T]["Row"];
export type TablesInsert<T extends keyof PublicTables> = PublicTables[T]["Insert"];
export type TablesUpdate<T extends keyof PublicTables> = PublicTables[T]["Update"];
