import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

  const icons: Record<string, ReactNode> = {
    plus: <path d="M12 5v14M5 12h14" />,
    upload: (
        <>
            <path d="M12 15V3m-4 4 4-4 4 4M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
        </>
    ),
    search: (
        <>
            <circle cx="10.5" cy="10.5" r="6" />
            <path d="m15 15 4 4" />
        </>
    ),
    file: (
        <>
            <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" />
        </>
    ),
    chevron: <path d="m9 10 3 3 3-3" />,
    right: <path d="m10 8 4 4-4 4" />,
    share: (
        <>
            <path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M19 8v6m-3-3h6" />
            <circle cx="9" cy="7" r="3" />
        </>
    ),
    undo: <path d="M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10h-3" />,
    redo: <path d="m16 5 4 4-4 4m4-4H10a5 5 0 0 0 0 10h3" />,
    bold: <path d="M7 12V5h6a3.5 3.5 0 0 1 0 7H7Zm0 0v7h7a3.5 3.5 0 0 0 0-7h-1" />,
    italic: <path d="M11 5h7M6 19h7m2-14L9 19" />,
    underline: <path d="M6 4v7a6 6 0 0 0 12 0V4M5 21h14" />,
    bullet: (
        <>
            <path d="M9 6h11M9 12h11M9 18h11" />
            <path strokeWidth="2.6" d="M4 6h.01M4 12h.01M4 18h.01" />
        </>
    ),
    number: <path d="M10 6h10m-10 6h10m-10 6h10M4 4l1-1v6m-1 0h2m-2 5a1.5 1.5 0 0 1 3 0c0 1-2 2-3 4h3" />,
    align: <path d="M4 5h16M4 10h10M4 15h16M4 20h10" />,
    center: <path d="M4 5h16M7 10h10M4 15h16M7 20h10" />,
    check: <path d="m5 12 4 4L19 6" />,
    cloud: (
        <>
            <path d="M7 17H6a4 4 0 1 1 1-8 5.5 5.5 0 0 1 10.5 1H18a3.5 3.5 0 0 1 1 6.9" />
            <path d="m9 16 2 2 4-4" />
        </>
    ),
    more: (
        <>
            <circle cx="5" cy="12" r="1" />
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
        </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    edit: <path d="m13 6 5 5M5 19l5-1L20 8l-4-4L6 14l-1 5Z" />,
    grid: (
        <>
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <rect x="14" y="14" width="6" height="6" rx="1" />
        </>
    ),
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    lock: (
        <>
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
        </>
    ),
    logout: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9" />,
};

function Icon({ name, size = 19 }: { name: string; size?: number }) {
    return (
        <svg
            aria-hidden="true"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {icons[name]}
        </svg>
    );
}

function Brand() {
    return (
        <div className="brand flex items-center gap-3">
            <span className="brand-mark grid place-items-center">
                <svg aria-hidden="true" viewBox="0 0 32 32" width="25" height="25" fill="none">
                    <path
                        d="M8 9h15L10 22h14M16 9l-5 5m8 8 5-5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
            <span>
                Zynk<span className="brand-accent">Draft</span>
            </span>
        </div>
    );
}

const auth = { session: "/api/auth/verify", login: "/api/auth/login", signup: "/api/auth/signup" };
type AuthUser = { id: string; email: string; name: string };

function App() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [check, setCheck] = useState(0);
    const [checking, setChecking] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
    const heading = useRef<HTMLHeadingElement>(null);
    const isSignup = mode === "signup";

    useEffect(() => {
        const controller = new AbortController();
        let active = true;
        const timeout = window.setTimeout(() => controller.abort(), 8000);

        async function verifyUser() {
            try {
                const response = await fetch(auth.session, {
                    credentials: "same-origin",
                    cache: "no-store",
                    headers: { Accept: "application/json" },
                    signal: controller.signal,
                });
                if (!active) return;
                const data = await response.json();
                if (response.ok && data.success && data.user) {
                    setCurrentUser(data.user);
                    setLoggedIn(true);
                } else {
                    setLoggedIn(false);
                    if (check > 0) setMessage("Your session could not be verified. Please sign in again.");
                }
            } catch {
                if (!active) return;
                setLoggedIn(false);
                setMessage("The account service is unavailable right now. Please try again later.");
            } finally {
                window.clearTimeout(timeout);
                if (active) setChecking(false);
            }
        }

        void verifyUser();
        return () => {
            active = false;
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [check]);

    function switchMode() {
        setMode(isSignup ? "login" : "signup");
        setMessage("");
        setShowPassword(false);
        requestAnimationFrame(() => heading.current?.focus());
    }

    async function submitAuth(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (checking || submitting) return;
        const fields = new FormData(event.currentTarget);
        const email = String(fields.get("email") ?? "").trim();
        const password = String(fields.get("password") ?? "");
        const name = String(fields.get("name") ?? "").trim();
        if (isSignup && !name) {
            setMessage("Enter your name to create an account.");
            return;
        }
        setSubmitting(true);
        setMessage("");
        try {
            const response = await fetch(auth[mode], {
                method: "POST",
                credentials: "same-origin",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(isSignup ? { name, email, password } : { email, password }),
                signal: AbortSignal.timeout(8000),
            });
            const data = await response.json();
            if (response.ok && data.success) {
                setCurrentUser(data.user);
                setLoggedIn(true);
            } else {
                setMessage(data.message || "Authentication failed. Please try again.");
            }
        } catch {
            setMessage("The account service is unavailable right now. Please try again later.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loggedIn && currentUser) {
        return (
            <Workspace
                currentUser={currentUser}
                onLogout={() => {
                    setLoggedIn(false);
                    setCurrentUser(null);
                }}
            />
        );
    }

    return (
        <main className="auth-shell grid min-h-dvh grid-cols-1 lg:grid-cols-2">
            <section className="auth-side flex min-w-0 flex-col" aria-labelledby="login-title">
                <Brand />
                <div className="auth-content mx-auto my-auto w-full max-w-[390px] py-12">
                    <span className="auth-eyebrow mb-4 inline-flex items-center gap-2">
                        <span className="status-dot" /> WORKSPACE ACCESS
                    </span>
                    <h1 id="login-title" ref={heading} tabIndex={-1}>
                        {isSignup ? "Create your account." : "Welcome back."}
                    </h1>
                    <p className="auth-muted mt-3 text-base">
                        {isSignup
                            ? "Set up your ZynkDraft account to start writing."
                            : "Sign in to pick up where you left off."}
                    </p>
                    <form
                        key={mode}
                        className="mt-8 grid gap-5"
                        onSubmit={submitAuth}
                        aria-busy={checking || submitting}
                    >
                        {isSignup && (
                            <label className="grid gap-2 font-semibold" htmlFor="signup-name">
                                Full name
                                <input
                                    className="auth-input w-full rounded-lg px-3.5"
                                    id="signup-name"
                                    name="name"
                                    autoComplete="name"
                                    placeholder="Your name"
                                    maxLength={100}
                                    required
                                />
                            </label>
                        )}
                        <label className="grid gap-2 font-semibold" htmlFor="login-email">
                            Email address
                            <input
                                className="auth-input w-full rounded-lg px-3.5"
                                id="login-email"
                                name="email"
                                type="email"
                                autoComplete="username"
                                placeholder="you@example.com"
                                required
                            />
                        </label>
                        <div className="grid gap-2">
                            <label className="font-semibold" htmlFor="login-password">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    className="auth-input w-full rounded-lg pr-16 pl-3.5"
                                    id="login-password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    autoComplete={isSignup ? "new-password" : "current-password"}
                                    placeholder={isSignup ? "Create a password" : "Enter your password"}
                                    minLength={isSignup ? 8 : undefined}
                                    required
                                />
                                <button
                                    type="button"
                                    className="auth-reveal absolute inset-y-0 right-1 rounded-lg px-2 font-semibold"
                                    onClick={() => setShowPassword((v) => !v)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>
                        <button
                            className="primary auth-submit mt-1 flex w-full items-center justify-center gap-2 rounded-lg px-4"
                            disabled={checking || submitting}
                            type="submit"
                        >
                            {checking
                                ? "Checking session…"
                                : submitting
                                  ? isSignup
                                      ? "Creating account…"
                                      : "Signing in…"
                                  : isSignup
                                    ? "Create account"
                                    : "Sign in"}
                            {!checking && !submitting && <Icon name="arrow" size={18} />}
                        </button>
                        {message && (
                            <p role="status" className="auth-message rounded-lg px-3.5 py-3">
                                {message}
                            </p>
                        )}
                    </form>
                    <div className="auth-muted mt-3 flex flex-wrap items-center gap-x-2">
                        <p>{isSignup ? "Already have an account?" : "New to ZynkDraft?"}</p>
                        <button
                            type="button"
                            disabled={checking || submitting}
                            className="min-h-11 rounded-sm font-bold text-[#d3f879] underline-offset-4 hover:underline"
                            onClick={switchMode}
                        >
                            {isSignup ? "Sign in" : "Create an account"}
                        </button>
                    </div>
                </div>
                <footer className="auth-muted flex items-center gap-2">
                    <Icon name="lock" size={16} /> ZynkDraft workspace access
                </footer>
            </section>
            <section className="auth-visual relative hidden min-w-0 flex-col justify-between overflow-hidden rounded-[22px] lg:flex">
                <div className="auth-eyebrow flex items-center gap-2">
                    <Icon name="edit" size={18} /> THE WRITING WORKSPACE
                </div>
                <svg
                    className="auth-art mx-auto w-full max-w-[510px]"
                    viewBox="0 0 500 340"
                    aria-hidden="true"
                    fill="none"
                >
                    <defs>
                        <linearGradient
                            id="auth-paper"
                            x1="80"
                            y1="30"
                            x2="470"
                            y2="310"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop stopColor="#30382c" />
                            <stop offset="1" stopColor="#1c211a" />
                        </linearGradient>
                    </defs>
                    <rect
                        x="61"
                        y="63"
                        width="356"
                        height="234"
                        rx="15"
                        transform="rotate(-10 61 63)"
                        fill="#22271f"
                        stroke="#4e5b46"
                    />
                    <rect x="95" y="42" width="356" height="250" rx="15" fill="url(#auth-paper)" />
                    <text x="122" y="170" fill="#f2f5ed" fontSize="30" fontWeight="800">
                        The next chapter.
                    </text>
                </svg>
                <div className="auth-pitch relative">
                    <h2>
                        Make room
                        <br />
                        for your best ideas.
                    </h2>
                </div>
            </section>
        </main>
    );
}

const initialMockPeople = [
    { id: "jordan@zynkdraft.com", name: "Jordan Lee", initials: "JL", email: "jordan@zynkdraft.com", color: "blue" },
    { id: "sam@zynkdraft.com", name: "Sam Rivera", initials: "SR", email: "sam@zynkdraft.com", color: "green" },
];
type Draft = { id: string; title: string; html: string; owner: string; shared: string[]; label: string };
const tools = [
    { icon: "bold", name: "Bold", command: "bold" },
    { icon: "italic", name: "Italic", command: "italic" },
    { icon: "underline", name: "Underline", command: "underline" },
    { icon: "bullet", name: "Bulleted list", command: "insertUnorderedList" },
    { icon: "number", name: "Numbered list", command: "insertOrderedList" },
    { icon: "align", name: "Align left", command: "justifyLeft" },
    { icon: "center", name: "Align center", command: "justifyCenter" },
];
const iconButton = "icon-button grid shrink-0 place-items-center rounded-lg";

function Workspace({ currentUser, onLogout }: { currentUser: AuthUser; onLogout: () => void }) {
    const [drafts, setDrafts] = useState<Draft[]>([]);
    const [selected, setSelected] = useState("");
    const [modal, setModal] = useState<"share" | "search" | "account" | null>(null);
    const [query, setQuery] = useState("");
    const [recipient, setRecipient] = useState("");
    const [announcement, setAnnouncement] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [mobileNav, setMobileNav] = useState(false);
    const [activeFormats, setActiveFormats] = useState<string[]>([]);
    const [block, setBlock] = useState("p");
    const [zoom, setZoom] = useState("100");

    const editor = useRef<HTMLDivElement>(null);
    const title = useRef<HTMLInputElement>(null);
    const fileInput = useRef<HTMLInputElement>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const selection = useRef<Range | null>(null);
    const focusTitle = useRef(false);
    const restoreFocus = useRef<HTMLElement | null>(null);

    const user = currentUser.id;
    const person = {
        id: currentUser.id,
        name: currentUser.name,
        initials: currentUser.name.substring(0, 2).toUpperCase(),
        email: currentUser.email,
        color: "violet",
    };
    const people = [person, ...initialMockPeople];

    // FETCH DOCS FROM YOUR API
    useEffect(() => {
        async function loadDocs() {
            try {
                const res = await fetch("/api/document-api/document", { credentials: "same-origin" });
                const data = await res.json();

                if (data.success && data.documents.length > 0) {
                    const formatted = data.documents.map((d: any) => ({
                        id: d.id,
                        title: d.title,
                        html: d.html,
                        owner: d.owner_id,
                        shared: d.shared_with || [],
                        label: "DOCUMENT",
                    }));
                    setDrafts(formatted);
                    setSelected(formatted[0].id);
                } else if (data.success && data.documents.length === 0) {
                    add("Welcome to ZynkDraft", "<p>Start writing here...</p>", false);
                }
            } catch (e) {
                console.error("Failed to load docs");
            }
        }
        loadDocs();
    }, [user]);

    // SAVE DOC TO YOUR API
    async function syncDoc(updatedDraft: Draft) {
        setIsSaving(true);
        try {
            await fetch("/api/document-api/document", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify(updatedDraft),
            });
        } catch (e) {
            console.error("Failed to save");
        }
        setIsSaving(false);
    }

    const owned = drafts.filter((d) => d.owner === user);
    const shared = drafts.filter((d) => d.shared.includes(user) && d.owner !== user);
    const accessible = [...owned, ...shared];
    const draft = accessible.find((d) => d.id === selected);
    const candidates = initialMockPeople.filter((p) => draft && !draft.shared.includes(p.id));

    useLayoutEffect(() => {
        if (editor.current) editor.current.innerHTML = draft?.html || "<p><br></p>";
        selection.current = null;
        if (focusTitle.current && title.current) {
            title.current.focus();
            title.current.select();
            focusTitle.current = false;
        }
    }, [draft?.id]);

    function readFormats() {
        const current = window.getSelection();
        if (!current?.rangeCount || !editor.current?.contains(current.anchorNode)) return;
        selection.current = current.getRangeAt(0).cloneRange();
        setActiveFormats(tools.filter((tool) => document.queryCommandState(tool.command)).map((tool) => tool.command));
        const value = String(document.queryCommandValue("formatBlock")).toLowerCase();
        setBlock(value === "h2" || value === "h3" ? value : "p");
    }

    useEffect(() => {
        document.addEventListener("selectionchange", readFormats);
        return () => document.removeEventListener("selectionchange", readFormats);
    }, []);

    useEffect(() => {
        if (modal && !dialog.current?.open) dialog.current?.showModal();
        if (!modal && dialog.current?.open) {
            dialog.current.close();
            restoreFocus.current?.focus();
        }
    }, [modal]);

    function openModal(next: typeof modal) {
        restoreFocus.current = document.activeElement as HTMLElement;
        setQuery("");
        setRecipient("");
        setModal(next);
    }

    function choose(id: string) {
        setSelected(id);
        setActiveFormats([]);
        setBlock("p");
        setMobileNav(false);
    }

    function add(titleText = "Untitled document", html = "", imported = false) {
        const id = crypto.randomUUID();
        const newDraft = {
            id,
            title: titleText,
            html,
            owner: user,
            shared: [],
            label: imported ? "IMPORTED" : "NEW DOCUMENT",
        };
        setDrafts((items) => [newDraft, ...items]);
        void syncDoc(newDraft);
        focusTitle.current = !imported;
        choose(id);
        setAnnouncement(imported ? "Text file imported." : "Document created.");
    }

    function patchDraft(update: Partial<Draft>) {
        setDrafts((items) =>
            items.map((item) => {
                if (item.id === draft?.id) {
                    const updated = { ...item, ...update };
                    void syncDoc(updated);
                    return updated;
                }
                return item;
            }),
        );
    }

    function saveEditor() {
        if (editor.current) patchDraft({ html: editor.current.innerHTML });
    }

    function format(command: string, value?: string) {
        if (!editor.current) return;
        editor.current.focus();
        const current = window.getSelection();
        if (current && selection.current && editor.current.contains(selection.current.startContainer)) {
            current.removeAllRanges();
            current.addRange(selection.current);
        }
        document.execCommand(command, false, value);
        saveEditor();
        readFormats();
    }

    async function importText(file?: File) {
        if (!file) return;
        if (!/\.txt$/i.test(file.name) || file.size > 1024 * 1024) {
            setAnnouncement("Choose a .txt file up to 1 MB.");
            return;
        }
        try {
            const text = await file.text();
            const html = text
                .replace(/\r\n?/g, "\n")
                .split("\n")
                .map((line) => {
                    const paragraph = document.createElement("p");
                    if (line) paragraph.textContent = line;
                    else paragraph.append(document.createElement("br"));
                    return paragraph.outerHTML;
                })
                .join("");
            add(file.name.replace(/\.txt$/i, "") || "Imported document", html, true);
        } catch {
            setAnnouncement("That file could not be read. Please try again.");
        }
    }

    const plainText = draft
        ? (new DOMParser()
              .parseFromString(draft.html.replace(/<\/(?:p|div|h[1-6]|li)>|<br\s*\/?>/gi, "$& "), "text/html")
              .body.textContent?.trim() ?? "")
        : "";
    const words = plainText ? plainText.split(/\s+/).length : 0;

    function docRows(items: Draft[]) {
        return items.map((item) => (
            <button
                key={item.id}
                type="button"
                onClick={() => choose(item.id)}
                aria-current={draft?.id === item.id ? "page" : undefined}
                className={`doc-row flex w-full items-center gap-3 rounded-lg px-3 text-left ${draft?.id === item.id ? "selected" : ""}`}
            >
                <Icon name="file" size={18} />
                <span className="min-w-0 flex-1 truncate">{item.title || "Untitled document"}</span>
                {draft?.id === item.id && <span className="current-dot" />}
            </button>
        ));
    }

    function toolButton(icon: string, label: string, command: string, toggle = false) {
        return (
            <button
                key={command}
                type="button"
                className={iconButton}
                title={label}
                aria-label={label}
                aria-pressed={toggle ? activeFormats.includes(command) : undefined}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => format(command)}
            >
                <Icon name={icon} size={18} />
            </button>
        );
    }

    return (
        <div className="app-shell">
            {mobileNav && (
                <button
                    className="nav-scrim"
                    type="button"
                    aria-label="Close sidebar"
                    onClick={() => setMobileNav(false)}
                />
            )}
            <aside
                className={`sidebar flex flex-col ${mobileNav ? "sidebar-open" : ""}`}
                aria-label="Workspace sidebar"
            >
                <Brand />
                <div className="side-body flex flex-1 flex-col">
                    <div className="side-actions grid gap-2">
                        <button
                            type="button"
                            className="primary flex items-center gap-2.5 rounded-lg px-3.5"
                            onClick={() => add()}
                        >
                            <Icon name="plus" />
                            New document
                        </button>
                        <button
                            type="button"
                            className="outline-button flex items-center gap-2.5 rounded-lg px-3.5"
                            onClick={() => fileInput.current?.click()}
                            title="Import a .txt file up to 1 MB"
                        >
                            <Icon name="upload" size={17} />
                            Import file<span className="file-tag ml-auto">.txt</span>
                        </button>
                        <input
                            hidden
                            type="file"
                            ref={fileInput}
                            accept=".txt,text/plain"
                            onChange={(event) => {
                                void importText(event.currentTarget.files?.[0]);
                                event.currentTarget.value = "";
                            }}
                        />
                    </div>
                    <button
                        className="search-trigger flex w-full items-center gap-2.5 rounded-lg px-3 text-left"
                        type="button"
                        onClick={() => openModal("search")}
                    >
                        <Icon name="search" size={18} />
                        <span className="flex-1">Search documents</span>
                        <kbd>⌘ K</kbd>
                    </button>
                    <nav aria-label="Documents" className="documents">
                        <section>
                            <h2 className="side-label flex items-center justify-between">
                                My documents <span>{owned.length}</span>
                            </h2>
                            {owned.length ? docRows(owned) : <p className="nav-empty">No documents yet</p>}
                        </section>
                        <section>
                            <h2 className="side-label flex items-center justify-between">
                                Shared with me <span>{shared.length}</span>
                            </h2>
                            {shared.length ? docRows(shared) : <p className="nav-empty">Nothing shared yet</p>}
                        </section>
                    </nav>
                </div>
                <div className="side-footer">
                    <button
                        type="button"
                        className="profile flex w-full items-center gap-3 rounded-lg text-left"
                        onClick={() => openModal("account")}
                    >
                        <span aria-hidden="true" className={`avatar ${person.color}`}>
                            {person.initials}
                        </span>
                        <span className="min-w-0 flex-1">
                            <strong className="block truncate">{person.name}</strong>
                            <span className="profile-caption block">Workspace</span>
                        </span>
                        <Icon name="more" size={18} />
                    </button>
                </div>
            </aside>
            <main className="main-panel min-w-0">
                <header className="topbar flex items-center justify-between gap-3">
                    <div className="breadcrumbs flex min-w-0 items-center gap-2.5">
                        <button
                            type="button"
                            className={`${iconButton} mobile-toggle`}
                            aria-label="Open sidebar"
                            aria-expanded={mobileNav}
                            onClick={() => setMobileNav(true)}
                        >
                            <Icon name="menu" />
                        </button>
                        <span className="workspace-crumb flex shrink-0 items-center gap-2">
                            <Icon name="grid" size={17} /> Workspace
                        </span>
                        <span className="crumb-divider">
                            <Icon name="right" size={16} />
                        </span>
                        {draft && (
                            <button
                                type="button"
                                className="crumb-current flex min-w-0 items-center gap-2 text-left"
                                onClick={() => {
                                    title.current?.focus();
                                    title.current?.select();
                                }}
                            >
                                <span className="truncate">{draft.title || "Untitled document"}</span>
                                <Icon name="edit" size={14} />
                            </button>
                        )}
                    </div>
                    {draft && (
                        <div className="flex shrink-0 items-center gap-4">
                            <span className="session-state flex items-center gap-2">
                                <Icon name="cloud" size={19} /> {isSaving ? "Saving..." : "Saved"}
                            </span>
                            <button
                                type="button"
                                className="primary share-button flex items-center gap-2 rounded-lg px-3.5"
                                onClick={() => openModal("share")}
                            >
                                <Icon name="share" size={18} /> Share
                            </button>
                        </div>
                    )}
                </header>
                {draft ? (
                    <>
                        <div
                            className="toolbar flex flex-wrap items-center"
                            role="group"
                            aria-label="Formatting toolbar"
                        >
                            <div className="tool-group flex items-center">
                                {toolButton("undo", "Undo", "undo")}
                                {toolButton("redo", "Redo", "redo")}
                            </div>
                            <div className="tool-group flex items-center">
                                <label className="select-wrap">
                                    <select
                                        aria-label="Text style"
                                        value={block}
                                        onChange={(event) => {
                                            setBlock(event.target.value);
                                            format("formatBlock", event.target.value);
                                        }}
                                    >
                                        <option value="p">Normal text</option>
                                        <option value="h2">Heading 1</option>
                                        <option value="h3">Heading 2</option>
                                    </select>
                                    <Icon name="chevron" size={17} />
                                </label>
                            </div>
                            <div className="tool-group flex items-center">
                                {tools.slice(0, 3).map((tool) => toolButton(tool.icon, tool.name, tool.command, true))}
                            </div>
                            <div className="tool-group flex items-center">
                                {tools.slice(3, 5).map((tool) => toolButton(tool.icon, tool.name, tool.command, true))}
                            </div>
                            <div className="tool-group flex items-center">
                                {tools.slice(5).map((tool) => toolButton(tool.icon, tool.name, tool.command, true))}
                            </div>
                        </div>
                        <div className="canvas">
                            <div className="canvas-inner">
                                <div className="canvas-meta flex items-center justify-between gap-4">
                                    <span className="flex items-center gap-2">
                                        <Icon name="file" size={16} /> Document editor
                                    </span>
                                    <span className="page-label">PAGE 01</span>
                                </div>
                                <article
                                    className="paper"
                                    style={{ "--zoom": Number(zoom) / 100 } as React.CSSProperties}
                                >
                                    <div className="paper-label flex items-center gap-2">
                                        <span />
                                        {draft.label}
                                    </div>
                                    <input
                                        ref={title}
                                        className="paper-title"
                                        aria-label="Document title"
                                        value={draft.title}
                                        placeholder="Untitled document"
                                        onChange={(event) => patchDraft({ title: event.target.value })}
                                        onBlur={() => {
                                            if (!draft.title.trim()) patchDraft({ title: "Untitled document" });
                                        }}
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter") {
                                                event.preventDefault();
                                                editor.current?.focus();
                                            }
                                        }}
                                    />
                                    <div className="paper-line" />
                                    <div
                                        key={draft.id}
                                        ref={editor}
                                        className="editable"
                                        role="textbox"
                                        aria-multiline="true"
                                        contentEditable
                                        suppressContentEditableWarning
                                        onInput={saveEditor}
                                        onPaste={(event) => {
                                            event.preventDefault();
                                            document.execCommand(
                                                "insertText",
                                                false,
                                                event.clipboardData.getData("text/plain"),
                                            );
                                            saveEditor();
                                        }}
                                        onDrop={(event) => event.preventDefault()}
                                    />
                                </article>
                            </div>
                        </div>
                        <footer className="statusbar flex items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                                <span className="flex items-center gap-2">
                                    <span className="status-dot" /> Draft
                                </span>
                                <span>
                                    {words} {words === 1 ? "word" : "words"}
                                </span>
                                <span className="character-count">{plainText.length} characters</span>
                            </div>
                            <label className="select-wrap zoom">
                                <select
                                    value={zoom}
                                    onChange={(event) => setZoom(event.target.value)}
                                    aria-label="Text zoom"
                                >
                                    <option value="80">80%</option>
                                    <option value="100">100%</option>
                                    <option value="125">125%</option>
                                </select>
                                <Icon name="chevron" size={17} />
                            </label>
                        </footer>
                    </>
                ) : (
                    <div className="empty-workspace grid place-content-center text-center">
                        <div className="mx-auto">
                            <Icon name="file" size={32} />
                        </div>
                        <h1>Nothing open yet</h1>
                        <p>Create a document or select one from your workspace.</p>
                        <button
                            type="button"
                            className="primary mx-auto flex items-center gap-2 rounded-lg px-4"
                            onClick={() => add()}
                        >
                            <Icon name="plus" />
                            New document
                        </button>
                    </div>
                )}
            </main>
            {announcement && (
                <div className="toast flex items-center gap-3" role="status">
                    <span>{announcement}</span>
                    <button type="button" className={iconButton} onClick={() => setAnnouncement("")}>
                        <Icon name="close" size={17} />
                    </button>
                </div>
            )}
            <dialog
                ref={dialog}
                className="dialog"
                onCancel={(event) => {
                    event.preventDefault();
                    setModal(null);
                }}
            >
                {modal && (
                    <>
                        <header className="flex items-center justify-between gap-3">
                            <h2>
                                {modal === "share"
                                    ? "Share document"
                                    : modal === "search"
                                      ? "Find a document"
                                      : "Account Settings"}
                            </h2>
                            <button type="button" className={iconButton} onClick={() => setModal(null)}>
                                <Icon name="close" />
                            </button>
                        </header>
                        {modal === "share" && draft && (
                            <>
                                <p className="dialog-copy">
                                    Manage access to <strong>{draft.title || "Untitled document"}</strong>.
                                </p>
                                {draft.owner === user && (
                                    <form
                                        className="share-form flex gap-2"
                                        onSubmit={(event) => {
                                            event.preventDefault();
                                            if (candidates.some((p) => p.id === recipient)) {
                                                patchDraft({ shared: [...draft.shared, recipient] });
                                                setRecipient("");
                                                setAnnouncement("Editor access granted.");
                                            }
                                        }}
                                    >
                                        <select
                                            value={recipient}
                                            aria-label="Choose a teammate"
                                            onChange={(event) => setRecipient(event.target.value)}
                                        >
                                            <option value="">
                                                {candidates.length
                                                    ? "Choose a teammate"
                                                    : "Everyone already has access"}
                                            </option>
                                            {candidates.map((p) => (
                                                <option key={p.id} value={p.id}>
                                                    {p.name}
                                                </option>
                                            ))}
                                        </select>
                                        <button type="submit" className="primary rounded-lg px-4" disabled={!recipient}>
                                            Add editor
                                        </button>
                                    </form>
                                )}
                                <h3 className="access-title">People with access</h3>
                                {[draft.owner, ...draft.shared].map((id) => {
                                    const p = people.find((item) => item.id === id) || {
                                        name: id,
                                        email: id,
                                        initials: id.substring(0, 2).toUpperCase(),
                                        color: "violet",
                                    };
                                    return (
                                        <div key={id} className="access-row flex items-center gap-3">
                                            <span aria-hidden="true" className={`avatar ${p.color}`}>
                                                {p.initials}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <strong className="block">
                                                    {p.name}
                                                    {id === user ? " (you)" : ""}
                                                </strong>
                                                <span className="block truncate">{p.email}</span>
                                            </span>
                                            <span>{id === draft.owner ? "Owner" : "Editor"}</span>
                                            {user === draft.owner && id !== draft.owner && (
                                                <button
                                                    type="button"
                                                    className={iconButton}
                                                    onClick={() => {
                                                        patchDraft({
                                                            shared: draft.shared.filter((item) => item !== id),
                                                        });
                                                        setAnnouncement("Editor access removed.");
                                                    }}
                                                >
                                                    <Icon name="close" size={16} />
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </>
                        )}
                        {modal === "search" && (
                            <>
                                <input
                                    className="dialog-input"
                                    autoFocus
                                    placeholder="Search by document title"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                />
                                <div className="dialog-results">
                                    {accessible
                                        .filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase()))
                                        .map((item) => (
                                            <button
                                                type="button"
                                                className="doc-row flex w-full items-center gap-3 rounded-lg px-3 text-left"
                                                key={item.id}
                                                onClick={() => {
                                                    choose(item.id);
                                                    setModal(null);
                                                }}
                                            >
                                                <Icon name="file" />
                                                <span className="min-w-0 flex-1 truncate">
                                                    {item.title || "Untitled document"}
                                                </span>
                                                <Icon name="right" size={16} />
                                            </button>
                                        ))}
                                </div>
                            </>
                        )}
                        {modal === "account" && (
                            <>
                                <p className="dialog-copy">
                                    You are signed in as <strong>{currentUser.name}</strong> ({currentUser.email}).
                                </p>
                                <button
                                    type="button"
                                    className="outline-button flex w-full items-center gap-2.5 rounded-lg px-3.5 mt-4"
                                    onClick={onLogout}
                                >
                                    <Icon name="logout" size={17} /> Sign out
                                </button>
                            </>
                        )}
                    </>
                )}
            </dialog>
        </div>
    );
}

export default App;
