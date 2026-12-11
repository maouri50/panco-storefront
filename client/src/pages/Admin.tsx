import { trpc } from "@/lib/trpc";
import {
  MAX_PRODUCT_IMAGE_BYTES,
  prepareProductImage,
} from "@/lib/imageCompression";
import AdminDiscounts from "@/components/AdminDiscounts";
import AdminPromoCodes from "@/components/AdminPromoCodes";
import AdminAnalytics from "@/components/AdminAnalytics";
import {
  ArrowLeft,
  BarChart3,
  Check,
  ChevronRight,
  ClipboardList,
  LockKeyhole,
  LogOut,
  Mail,
  PackagePlus,
  Pencil,
  Percent,
  Plus,
  Save,
  Tag,
  Trash2,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

type AdminForm = {
  id?: number;
  slug: string;
  name: string;
  category: string;
  price: string;
  was: string;
  tag: string;
  image: string;
  gallery: string;
  colors: string;
  description: string;
  highlights: string;
  published: boolean;
  displayOrder: string;
};
type ManagedCatalogItem = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: string;
  was?: string;
  image: string;
  gallery: string[];
  swatches: string[];
  colors: { name: string; color: string; image: string }[];
  tag?: string;
  description: string;
  highlights: string[];
  published: boolean;
  displayOrder: number;
};
type AnnouncementForm = {
  enabled: boolean;
  messages: string[];
  backgroundColor: string;
  textColor: string;
  fontStyle: "mono" | "serif" | "sans";
  rotationSeconds: number;
};
const imageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;
type ImageContentType = (typeof imageTypes)[number];

const defaultAnnouncementForm: AnnouncementForm = {
  enabled: true,
  messages: [
    "Cash on Delivery available",
    "Electric scooters for everyday rides",
    "Interpanco / electric mobility",
  ],
  backgroundColor: "#3d513d",
  textColor: "#f6f5f2",
  fontStyle: "mono",
  rotationSeconds: 4,
};
const blankForm = (displayOrder = 1): AdminForm => ({
  slug: "",
  name: "",
  category: "",
  price: "",
  was: "",
  tag: "",
  image: "",
  gallery: "",
  colors: "",
  description: "",
  highlights: "",
  published: true,
  displayOrder: String(displayOrder),
});
const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const lines = (value: string) =>
  value
    .split("\n")
    .map(item => item.trim())
    .filter(Boolean);
const formFromItem = (item: ManagedCatalogItem): AdminForm => ({
  id: item.id,
  slug: item.slug,
  name: item.name,
  category: item.category,
  price: item.price,
  was: item.was ?? "",
  tag: item.tag ?? "",
  image: item.image,
  gallery: item.gallery.join("\n"),
  colors: item.colors
    .map(color => `${color.name} | ${color.color} | ${color.image}`)
    .join("\n"),
  description: item.description,
  highlights: item.highlights.join("\n"),
  published: item.published,
  displayOrder: String(item.displayOrder),
});

function OwnerLogin() {
  const utils = trpc.useUtils();
  const login = trpc.adminAuth.login.useMutation({
    onSuccess: async () => {
      await utils.adminAuth.status.invalidate();
    },
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <main className="admin-shell admin-state">
      <Link href="/" className="admin-back">
        <ArrowLeft size={15} /> Back to storefront
      </Link>
      <p className="admin-eyebrow">Private catalog desk</p>
      <h1>
        Sign in to
        <br />
        <em>manage Interpanco.</em>
      </h1>
      <p>
        Use the owner email and password stored securely in Vercel. This access
        is separate from Manus and is not saved in GitHub.
      </p>
      <form
        className="admin-login"
        onSubmit={event => {
          event.preventDefault();
          login.mutate({ email, password });
        }}
      >
        <label>
          Owner email
          <input
            required
            type="email"
            autoComplete="username"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={event => setPassword(event.target.value)}
          />
        </label>
        {login.error && <p className="admin-error">{login.error.message}</p>}
        <button
          className="admin-primary"
          disabled={login.isPending}
          type="submit"
        >
          <LockKeyhole size={15} />{" "}
          {login.isPending ? "Signing in…" : "Open catalog desk"}
        </button>
      </form>
    </main>
  );
}

export default function Admin() {
  const authStatus = trpc.adminAuth.status.useQuery(undefined, {
    retry: false,
  });
  const isAdmin = Boolean(authStatus.data?.signedIn);
  const configuration = authStatus.data?.configuration;
  const incompleteConfiguration = configuration
    ? [
        !configuration.email && "ADMIN_EMAIL",
        !configuration.password && "ADMIN_PASSWORD",
        !configuration.sessionSecret && "ADMIN_SESSION_SECRET",
      ].filter((item): item is string => Boolean(item))
    : [];
  const catalogQuery = trpc.catalog.adminList.useQuery(undefined, {
    enabled: isAdmin,
    retry: false,
  });
  const announcementQuery = trpc.announcements.publicConfig.useQuery();
  const subscribersQuery = trpc.newsletter.adminList.useQuery(undefined, {
    enabled: isAdmin,
    retry: false,
  });
  const [form, setForm] = useState<AdminForm>(blankForm());
  const [creatingFirst, setCreatingFirst] = useState(false);
  const [notice, setNotice] = useState("");
  const [discountNotice, setDiscountNotice] = useState("");
  const [preparingImage, setPreparingImage] = useState(false);
  const [announcementForm, setAnnouncementForm] = useState<AnnouncementForm>(
    defaultAnnouncementForm
  );
  const utils = trpc.useUtils();
  const refresh = async () => utils.catalog.adminList.invalidate();
  const createItem = trpc.catalog.create.useMutation({
    onSuccess: async item => {
      await refresh();
      setForm(formFromItem(item));
      setCreatingFirst(false);
      setNotice("Product added to the catalog.");
    },
  });
  const updateItem = trpc.catalog.update.useMutation({
    onSuccess: async item => {
      await refresh();
      setForm(formFromItem(item));
      setNotice("Catalog changes saved.");
    },
  });
  const removeItem = trpc.catalog.remove.useMutation({
    onSuccess: async () => {
      await refresh();
      setForm(blankForm());
      setNotice("Product removed from the catalog.");
    },
  });
  const uploadImage = trpc.catalog.uploadImage.useMutation({
    onSuccess: ({ url }) => {
      setForm(current => ({
        ...current,
        image: url,
        gallery: current.gallery.trim() ? current.gallery : url,
      }));
      setNotice(
        "Image uploaded to Interpanco storage. Save the product to publish it."
      );
    },
    onError: error =>
      setNotice(
        `Upload failed: ${error.message} You can try the image again; no external image website is required.`
      ),
  });
  const importCatalog = trpc.catalog.importCurrentCatalog.useMutation({
    onSuccess: async items => {
      await refresh();
      if (items[0]) setForm(formFromItem(items[0]));
      setCreatingFirst(false);
      setNotice(
        "Current product catalog imported. You can now edit each product."
      );
    },
  });
  const saveAnnouncement = trpc.announcements.update.useMutation({
    onSuccess: config => {
      setAnnouncementForm(config);
      setNotice("Announcement bar saved.");
    },
  });
  const unsubscribe = trpc.newsletter.adminUnsubscribe.useMutation({
    onSuccess: async result => {
      await utils.newsletter.adminList.invalidate();
      setNotice(`${result.email} marked unsubscribed.`);
    },
  });
  const logout = trpc.adminAuth.logout.useMutation({
    onSuccess: async () => {
      await utils.adminAuth.status.invalidate();
    },
  });
  const applyDiscount = trpc.catalog.applyDiscount.useMutation({
    onMutate: () => setDiscountNotice(""),
    onSuccess: async result => {
      setForm(current => {
        const changed = result.updated.find(item => item.id === current.id);
        return changed
          ? { ...current, price: changed.price, was: changed.was ?? "" }
          : current;
      });
      const action = result.percentage === 0
        ? "Discount removed from"
        : result.amountDh !== null
          ? `${result.amountDh} DH fixed discount applied to`
          : `${result.percentage}% discount applied to`;
      const skippedReason = result.percentage === 0
        ? "no valid discount"
        : result.amountDh !== null
          ? "unconfirmed price or discount is too high"
          : "unconfirmed or unsupported price";
      const summary = `${action} ${result.updated.length} scooter${result.updated.length === 1 ? "" : "s"}.${result.skipped.length ? ` ${result.skipped.length} skipped (${skippedReason}).` : ""}`;
      setDiscountNotice(summary);
      await Promise.all([refresh(), utils.catalog.publicList.invalidate()]);
    },
  });
  useEffect(() => {
    if (announcementQuery.data) setAnnouncementForm(announcementQuery.data);
  }, [announcementQuery.data]);

  const setField = <K extends keyof AdminForm>(field: K, value: AdminForm[K]) =>
    setForm(current => ({ ...current, [field]: value }));
  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!(imageTypes as readonly string[]).includes(file.type)) {
      setNotice("Choose a JPEG, PNG, WebP, or AVIF image.");
      return;
    }
    setPreparingImage(true);
    setNotice(
      file.size > MAX_PRODUCT_IMAGE_BYTES
        ? "Preparing a smaller high-quality copy of your photo…"
        : "Preparing image…"
    );
    try {
      const prepared = await prepareProductImage(file);
      uploadImage.mutate(
        {
          fileName: prepared.fileName,
          contentType: prepared.contentType,
          data: prepared.data,
        },
        {
          onSuccess: () =>
            setNotice(
              prepared.compressed
                ? `Image compressed to ${(prepared.finalBytes / 1_000_000).toFixed(2)} MB and uploaded to Interpanco storage. Save the product to publish it.`
                : "Image uploaded to Interpanco storage. Save the product to publish it."
            ),
        }
      );
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "The image could not be prepared. Please try again."
      );
    } finally {
      setPreparingImage(false);
    }
  };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const colors = lines(form.colors).map(line => {
      const [name, color, image] = line.split("|").map(value => value.trim());
      return {
        name: name || "Graphite",
        color: color || "#343b3e",
        image: image || form.image,
      };
    });
    const item = {
      slug: form.slug || slugify(form.name),
      name: form.name,
      category: form.category,
      price: form.price,
      was: form.was || undefined,
      tag: form.tag || undefined,
      image: form.image,
      gallery: lines(form.gallery).length ? lines(form.gallery) : [form.image],
      colors,
      swatches: colors.map(color => color.color),
      description: form.description,
      highlights: lines(form.highlights),
      published: form.published,
      displayOrder: Number(form.displayOrder) || 0,
    };
    if (form.id) updateItem.mutate({ id: form.id, item });
    else createItem.mutate(item);
  };

  if (authStatus.isLoading)
    return (
      <main className="admin-shell admin-state">
        <p className="admin-eyebrow">Interpanco / Admin</p>
        <h1>
          Opening the
          <br />
          <em>catalog ledger.</em>
        </h1>
      </main>
    );
  if (!authStatus.data?.configured)
    return (
      <main className="admin-shell admin-state">
        <Link href="/" className="admin-back">
          <ArrowLeft size={15} /> Back to storefront
        </Link>
        <p className="admin-eyebrow">Private catalog desk</p>
        <h1>
          One secure
          <br />
          <em>step remains.</em>
        </h1>
        <p>
          {incompleteConfiguration.length ? (
            <>
              Interpanco cannot read a valid Production value for{" "}
              <code>{incompleteConfiguration.join(", ")}</code>. In the{" "}
              <strong>panco-storefront</strong> Vercel project, save it as a
              Production environment value and redeploy. The password must be at
              least 12 characters and the session secret at least 32 characters.
            </>
          ) : (
            <>
              Before first sign-in, add <code>ADMIN_EMAIL</code>,{" "}
              <code>ADMIN_PASSWORD</code>, and <code>ADMIN_SESSION_SECRET</code>{" "}
              as encrypted environment values in the Interpanco Vercel project.
              Use a password of at least 12 characters and a random session
              value of at least 32 characters. Do not place either value in
              GitHub.
            </>
          )}
        </p>
      </main>
    );
  if (!isAdmin) return <OwnerLogin />;
  if (catalogQuery.isLoading)
    return (
      <main className="admin-shell admin-state">
        <Link href="/" className="admin-back">
          <ArrowLeft size={15} /> Back to storefront
        </Link>
        <p className="admin-eyebrow">Private catalog desk</p>
        <h1>
          Opening the
          <br />
          <em>product catalog.</em>
        </h1>
      </main>
    );
  if (catalogQuery.error) {
    const needsSchema =
      /catalog_items|does not exist|doesn't exist|table.*not found/i.test(
        catalogQuery.error.message
      );
    return (
      <main className="admin-shell admin-state">
        <Link href="/" className="admin-back">
          <ArrowLeft size={15} /> Back to storefront
        </Link>
        <p className="admin-eyebrow">Private catalog desk</p>
        <h1>
          {needsSchema ? (
            <>
              One database
              <br />
              <em>setup remains.</em>
            </>
          ) : (
            <>
              The ledger
              <br />
              <em>is unavailable.</em>
            </>
          )}
        </h1>
        {needsSchema ? (
          <>
            <p>
              Interpanco can reach your Production database, but its product
              tables have not been installed yet. On a computer, open your TiDB
              Cloud SQL Editor, select the database used by Interpanco, then run
              the downloaded setup file once. Return here and tap Try again.
            </p>
            <a className="admin-primary" href="/panco-tidb-schema.sql" download>
              Download database setup <ChevronRight size={16} />
            </a>
          </>
        ) : (
          <p>{catalogQuery.error.message}</p>
        )}
        <button
          type="button"
          className="admin-secondary"
          onClick={() => catalogQuery.refetch()}
        >
          Try again <ChevronRight size={16} />
        </button>
      </main>
    );
  }

  const items = catalogQuery.data ?? [];
  const saving =
    createItem.isPending ||
    updateItem.isPending ||
    removeItem.isPending ||
    importCatalog.isPending ||
    uploadImage.isPending ||
    saveAnnouncement.isPending ||
    applyDiscount.isPending ||
    preparingImage;
  const mutationError =
    createItem.error ??
    updateItem.error ??
    removeItem.error ??
    importCatalog.error ??
    uploadImage.error ??
    saveAnnouncement.error ??
    unsubscribe.error;
  const subscribers = subscribersQuery.data ?? [];
  return (
    <main className="admin-shell">
      <header className="admin-header">
        <Link href="/" className="admin-brand">
          <span>I</span> Interpanco
        </Link>
        <div>
          <p>Catalog desk / owner access</p>
          <a href="#admin-analytics" className="admin-discounts-link">
            <BarChart3 size={14} /> Visitors
          </a>
          <a href="#admin-discounts" className="admin-discounts-link">
            <Percent size={14} /> Discounts
          </a>
          <a href="#admin-promo-codes" className="admin-discounts-link">
            <Tag size={14} /> Promo codes
          </a>
          <button
            type="button"
            onClick={() => logout.mutate()}
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>
      <section className="admin-intro">
        <div>
          <p className="admin-eyebrow">Private catalog desk</p>
          <h1>
            Products,
            <br />
            <em>ready for the road.</em>
          </h1>
          <p>
            Add new scooter products, update supplier-confirmed details, control
            publication, and review consented newsletter subscribers.
          </p>
        </div>
        <div className="admin-intro__meta">
          <span>
            <ClipboardList size={17} /> {items.length} managed products
          </span>
          <span>
            <Check size={17} /> Owner-only access
          </span>
        </div>
      </section>
      <AdminAnalytics />
      <AdminDiscounts
        items={items}
        selectedId={form.id}
        busy={saving}
        pending={applyDiscount.isPending}
        notice={discountNotice}
        error={applyDiscount.error?.message}
        onApply={input => applyDiscount.mutate(input)}
      />
      <AdminPromoCodes items={items} />
      <section className="admin-announcement">
        <div>
          <p className="admin-eyebrow">Announcement bar</p>
          <h2>
            Messages in
            <br />
            <em>motion.</em>
          </h2>
          <p>
            These messages rotate above the storefront navigation. Add one
            message or as many as you need.
          </p>
        </div>
        <form
          onSubmit={event => {
            event.preventDefault();
            saveAnnouncement.mutate({
              ...announcementForm,
              messages: announcementForm.messages
                .map(message => message.trim())
                .filter(Boolean),
            });
          }}
        >
          <label className="admin-toggle">
            Show announcement bar
            <span>
              <input
                type="checkbox"
                checked={announcementForm.enabled}
                onChange={event =>
                  setAnnouncementForm(current => ({
                    ...current,
                    enabled: event.target.checked,
                  }))
                }
              />{" "}
              Visible to customers
            </span>
          </label>
          <div className="admin-announcement__appearance">
            <label>
              Bar color
              <input
                type="color"
                value={announcementForm.backgroundColor}
                onChange={event =>
                  setAnnouncementForm(current => ({
                    ...current,
                    backgroundColor: event.target.value,
                  }))
                }
              />
            </label>
            <label>
              Text color
              <input
                type="color"
                value={announcementForm.textColor}
                onChange={event =>
                  setAnnouncementForm(current => ({
                    ...current,
                    textColor: event.target.value,
                  }))
                }
              />
            </label>
            <label>
              Font
              <select
                value={announcementForm.fontStyle}
                onChange={event =>
                  setAnnouncementForm(current => ({
                    ...current,
                    fontStyle: event.target
                      .value as AnnouncementForm["fontStyle"],
                  }))
                }
              >
                <option value="mono">Studio mono</option>
                <option value="serif">Editorial serif</option>
                <option value="sans">Clean sans</option>
              </select>
            </label>
            <label>
              Change every (seconds)
              <input
                type="number"
                min="2"
                max="20"
                value={announcementForm.rotationSeconds}
                onChange={event =>
                  setAnnouncementForm(current => ({
                    ...current,
                    rotationSeconds: Number(event.target.value) || 4,
                  }))
                }
              />
            </label>
          </div>
          <div className="admin-announcement__messages">
            {announcementForm.messages.map((message, index) => (
              <div key={index}>
                <input
                  aria-label={`Announcement message ${index + 1}`}
                  value={message}
                  onChange={event =>
                    setAnnouncementForm(current => ({
                      ...current,
                      messages: current.messages.map((item, itemIndex) =>
                        itemIndex === index ? event.target.value : item
                      ),
                    }))
                  }
                  placeholder="Announcement message"
                />
                <button
                  type="button"
                  disabled={announcementForm.messages.length === 1}
                  onClick={() =>
                    setAnnouncementForm(current => ({
                      ...current,
                      messages: current.messages.filter(
                        (_, itemIndex) => itemIndex !== index
                      ),
                    }))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="admin-announcement__actions">
            <button
              type="button"
              className="admin-secondary"
              disabled={announcementForm.messages.length >= 12}
              onClick={() =>
                setAnnouncementForm(current => ({
                  ...current,
                  messages: [...current.messages, ""],
                }))
              }
            >
              <Plus size={15} /> Add message
            </button>
            <button className="admin-primary" type="submit" disabled={saving}>
              {saveAnnouncement.isPending ? "Saving…" : "Save announcement bar"}{" "}
              <Save size={15} />
            </button>
          </div>
        </form>
      </section>
      <section className="admin-announcement admin-subscribers">
        <div>
          <p className="admin-eyebrow">Newsletter list</p>
          <h2>
            Consented
            <br />
            <em>correspondence.</em>
          </h2>
          <p>
            Subscribers opt in from the public site. This desk records consent
            and can stop future email; it does not send campaigns automatically.
          </p>
        </div>
        <div>
          {subscribersQuery.isLoading ? (
            <p>Opening the subscriber list…</p>
          ) : subscribersQuery.error ? (
            <p className="admin-error">{subscribersQuery.error.message}</p>
          ) : (
            <div className="admin-subscriber-list">
              {subscribers.length ? (
                subscribers.map(subscriber => (
                  <div key={subscriber.id}>
                    <span>
                      <Mail size={14} /> {subscriber.email}
                    </span>
                    <small>{subscriber.status}</small>
                    {subscriber.status === "subscribed" && (
                      <button
                        type="button"
                        className="admin-secondary"
                        disabled={unsubscribe.isPending}
                        onClick={() =>
                          unsubscribe.mutate({ email: subscriber.email })
                        }
                      >
                        Unsubscribe
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <p>No newsletter subscribers yet.</p>
              )}
            </div>
          )}
        </div>
      </section>
      {items.length === 0 && !creatingFirst ? (
        <section className="admin-import">
          <div>
            <PackagePlus size={27} />
            <h2>
              Start your scooter catalog
              <br />
              your way.
            </h2>
            <p>
              Create your first product from scratch, or import the current
              catalog to edit its products.
            </p>
          </div>
          <div className="admin-import__actions">
            <button
              className="admin-secondary"
              type="button"
              disabled={saving}
              onClick={() => {
                setCreatingFirst(true);
                setForm(blankForm(1));
                setNotice("");
              }}
            >
              Create first product <Plus size={16} />
            </button>
            <button
              className="admin-primary"
              type="button"
              disabled={saving}
              onClick={() => importCatalog.mutate()}
            >
              {saving ? "Importing…" : "Import current catalog"}{" "}
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
      ) : (
        <section className="admin-workspace">
          {items.length > 0 && (
            <aside className="admin-list">
              <div className="admin-list__head">
                <p>Catalog products</p>
                <button
                  type="button"
                  onClick={() => {
                    setCreatingFirst(false);
                    setForm(
                      blankForm(
                        Math.max(0, ...items.map(item => item.displayOrder)) + 1
                      )
                    );
                    setNotice("");
                  }}
                >
                  <Plus size={15} /> New product
                </button>
              </div>
              <div className="admin-list__items">
                {items.map(item => (
                  <button
                    type="button"
                    key={item.id}
                    className={form.id === item.id ? "is-selected" : ""}
                    onClick={() => {
                      setCreatingFirst(false);
                      setForm(formFromItem(item));
                      setNotice("");
                    }}
                  >
                    <img src={item.image} alt="" />
                    <span>
                      <b>{item.name}</b>
                      <small>
                        {item.published ? "Published" : "Draft"} /{" "}
                        {item.category}
                      </small>
                    </span>
                    <Pencil size={14} />
                  </button>
                ))}
              </div>
            </aside>
          )}
          <section className="admin-editor">
            <div className="admin-editor__head">
              <div>
                <p className="admin-eyebrow">
                  {form.id ? "Edit product" : "New product"}
                </p>
                <h2>{form.name || "Untitled product"}</h2>
              </div>
              {form.id && (
                <button
                  className="admin-delete"
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    if (window.confirm(`Remove ${form.name} from the catalog?`))
                      removeItem.mutate({ id: form.id! });
                  }}
                >
                  <Trash2 size={15} /> Remove
                </button>
              )}
            </div>
            {notice && <p className="admin-notice">{notice}</p>}
            {mutationError && (
              <p className="admin-error">{mutationError.message}</p>
            )}
            {!form.id && (
              <p className="admin-notice">
                Starter prices and images are illustrative only. Replace them
                with confirmed supplier details before publishing; no
                specifications or sale claims are implied.
              </p>
            )}
            <form onSubmit={submit} className="admin-form">
              <div className="admin-form__grid">
                <label>
                  Product name
                  <input
                    required
                    value={form.name}
                    onChange={event => {
                      setField("name", event.target.value);
                      if (!form.slug)
                        setField("slug", slugify(event.target.value));
                    }}
                    placeholder="Example: Interpanco Urban"
                  />
                </label>
                <label>
                  Slug
                  <input
                    required
                    value={form.slug}
                    onChange={event =>
                      setField("slug", slugify(event.target.value))
                    }
                    placeholder="panco-urban"
                  />
                </label>
                <label>
                  Category
                  <input
                    required
                    value={form.category}
                    onChange={event => setField("category", event.target.value)}
                    placeholder="Urban electric scooter"
                  />
                </label>
                <label>
                  Price
                  <input
                    required
                    value={form.price}
                    onChange={event => setField("price", event.target.value)}
                    placeholder="2,490 MAD"
                  />
                </label>
                <label>
                  Previous price <small>Optional</small>
                  <input
                    value={form.was}
                    onChange={event => setField("was", event.target.value)}
                    placeholder="Leave blank unless verified"
                  />
                </label>
                <label>
                  Tag <small>Optional</small>
                  <input
                    value={form.tag}
                    onChange={event => setField("tag", event.target.value)}
                    placeholder="Preview model"
                  />
                </label>
                <div className="admin-span-two admin-image-field">
                  <label htmlFor="primary-image-url">Primary image URL</label>
                  <div className="admin-image-field__controls">
                    <input
                      id="primary-image-url"
                      required
                      value={form.image}
                      onChange={event => setField("image", event.target.value)}
                      placeholder="https://… or upload below"
                    />
                    <label
                      className="admin-secondary admin-upload-button"
                      htmlFor="primary-image-upload"
                    >
                      <Upload size={15} />{" "}
                      {preparingImage
                        ? "Preparing image…"
                        : uploadImage.isPending
                          ? "Uploading to Interpanco…"
                          : "Upload to Interpanco storage"}
                    </label>
                    <input
                      className="admin-upload-input"
                      id="primary-image-upload"
                      type="file"
                      accept={imageTypes.join(",")}
                      onChange={handleImageUpload}
                      disabled={saving}
                    />
                  </div>
                  {form.image && (
                    <img
                      className="admin-image-preview"
                      src={form.image}
                      alt="Primary product preview"
                    />
                  )}
                </div>
                <label>
                  Display order
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.displayOrder}
                    onChange={event =>
                      setField("displayOrder", event.target.value)
                    }
                  />
                </label>
                <label className="admin-toggle">
                  Visibility
                  <span>
                    <input
                      type="checkbox"
                      checked={form.published}
                      onChange={event =>
                        setField("published", event.target.checked)
                      }
                    />{" "}
                    Publish to storefront
                  </span>
                </label>
                <label className="admin-span-two">
                  Gallery image URLs <small>One URL per line</small>
                  <textarea
                    required
                    value={form.gallery}
                    onChange={event => setField("gallery", event.target.value)}
                    placeholder="https://…"
                  />
                </label>
                <label className="admin-span-two">
                  Color variants{" "}
                  <small>One per line: Name | #hex | image URL</small>
                  <textarea
                    value={form.colors}
                    onChange={event => setField("colors", event.target.value)}
                    placeholder="Graphite | #343b3e | https://…"
                  />
                </label>
                <label className="admin-span-two">
                  Description and product details
                  <textarea
                    required
                    value={form.description}
                    onChange={event =>
                      setField("description", event.target.value)
                    }
                    placeholder="Describe the model using confirmed supplier information…"
                  />
                </label>
                <label className="admin-span-two">
                  Specifications & highlights{" "}
                  <small>
                    One detail per line; use confirmed model information only
                  </small>
                  <textarea
                    required
                    value={form.highlights}
                    onChange={event =>
                      setField("highlights", event.target.value)
                    }
                    placeholder="Confirm model-specific equipment with supplier"
                  />
                </label>
              </div>
              <div className="admin-form__foot">
                <p>
                  Product photos are resized proportionally and compressed
                  before upload. No external image-hosting website is needed.
                </p>
                <button
                  className="admin-primary"
                  type="submit"
                  disabled={saving}
                >
                  {saving
                    ? "Saving…"
                    : form.id
                      ? "Save product changes"
                      : "Add product"}{" "}
                  <Save size={15} />
                </button>
              </div>
            </form>
          </section>
        </section>
      )}
    </main>
  );
}
