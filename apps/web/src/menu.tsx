import { useState, type FormEvent, type ReactNode } from "react";
import type { SessionView } from "../../../packages/protocol/src/index.js";
import { TableMenu } from "./entrance-scene.js";
import { ShareLink, shareUrl } from "./share-link.js";
import { copy } from "./text.js";
import { Avatar, Dialog, Icon } from "./ui.js";

export type EntryMode = "create" | "join";

type MenuProps = {
  session: SessionView | null;
  canCreateRooms: boolean;
  connecting?: string;
  pending: boolean;
  error: string;
  resume?: () => void;
  enter: (mode: EntryMode, name: string, code: string) => void;
  clearError: () => void;
  openRules: () => void;
  soundControl: ReactNode;
};

export function Menu({ session, canCreateRooms, connecting, pending, error, enter, resume, clearError, openRules, soundControl }: MenuProps) {
  const [mode, setMode] = useState<EntryMode | null>(null);
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const open = (next: EntryMode) => { clearError(); setMode(next); };
  const close = () => { if (!pending) { setMode(null); clearError(); } };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (mode) enter(mode, name.trim(), code.trim());
  };

  return <TableMenu>
    <div className="table-choices">
      {canCreateRooms && <button type="button" className="table-choice choice-gold" disabled={!!connecting} onClick={() => open("create")}>Создать комнату</button>}
      <button type="button" className="table-choice choice-wine" disabled={!!connecting} onClick={() => open("join")}>Войти по коду</button>
    </div>
    <div className="table-utilities">
      <button type="button" className="table-utility" onClick={openRules}><Icon name="info" />Правила</button>
      {soundControl}
      <ShareLink url={shareUrl()} label="Ссылка на игру" />
    </div>
    {(connecting || (!mode && error) || resume) && <div className="table-recovery">
      {connecting && <p role="status">{connecting}</p>}
      {!mode && error && <p className="error" role="alert">{error}</p>}
      {!connecting && resume && <button className="button secondary resume-room" disabled={pending} onClick={resume}>Вернуться в комнату</button>}
    </div>}
    {mode && <Dialog title={mode === "create" ? "Создать комнату" : "Войти по коду"} close={close}>
      <form className="entry-form" onSubmit={submit} aria-describedby={error ? "entry-error" : undefined}>
        {session ? <div className="guest-id"><Avatar {...session} /><span>{session.name}</span></div>
          : mode === "create" && <label className="field">Имя в экспедиции<input value={name} onChange={(event) => setName(event.target.value)} name="name" autoComplete="nickname" maxLength={32} placeholder="Ваше имя" required /></label>}
        {mode === "join" && <label className="field">Код приглашения<input name="code" value={code} autoComplete="off" autoCapitalize="characters" maxLength={8} pattern="[23456789A-HJ-KM-NP-Z]{8}" onChange={(event) => setCode(event.target.value.toUpperCase())} placeholder="8 символов" required aria-describedby={error ? "entry-error" : undefined} /></label>}
        {error && <p className="error" id="entry-error" role="alert">{error}</p>}
        <button className="button primary entry-submit" disabled={pending} type="submit">{pending ? "Подождите…" : mode === "create" ? copy.create : copy.join}<span className="arrow" aria-hidden="true">→</span></button>
      </form>
    </Dialog>}
  </TableMenu>;
}
