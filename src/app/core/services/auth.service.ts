import { Injectable, signal, computed } from '@angular/core';
import { createClient, SupabaseClient, User, Session } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

export interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly supabase: SupabaseClient;

  // Global Auth State
  readonly state = signal<AuthState>({ user: null, session: null, loading: true });

  // Computed utilities
  readonly user = computed(() => this.state().user);
  readonly session = computed(() => this.state().session);
  readonly isAuthenticated = computed(() => !!this.state().user);
  readonly authLoading = computed(() => this.state().loading);

  private _initPromise!: Promise<void>;

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
    this._initPromise = this.initializeAuth();
  }

  get client(): SupabaseClient {
    return this.supabase;
  }

  waitForInit() {
    return this._initPromise;
  }

  private async initializeAuth() {
    const { data: { session } } = await this.supabase.auth.getSession();
    this.updateState(session);

    this.supabase.auth.onAuthStateChange((_event, session) => {
      this.updateState(session);
    });
  }

  private updateState(session: Session | null) {
    this.state.set({ user: session?.user ?? null, session, loading: false });
  }

  async signIn(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  async signUp(email: string, password: string) {
    return this.supabase.auth.signUp({ email, password });
  }

  async signOut() {
    await this.supabase.auth.signOut();
  }
}
