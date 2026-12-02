# Installation

HaCasa Nova needs **Home Assistant 2024.4 or newer**. It ships as one file, `hacasa-nova.js`, that you can use in two ways:

- as a **sidebar panel** (recommended): its own entry in the sidebar, full screen, with clean URLs per room;
- as a **dashboard card**: no YAML at all, the panel lives inside a dashboard view.

Both use the same settings, so you can switch later.

## 1. Download

=== "HACS (recommended)"

    1. Open **HACS** in Home Assistant.
    2. Open the menu (⋮, top right) and choose **Custom repositories**.
    3. Add `https://github.com/CrilleBaba/HaCasa-CB` with type **Dashboard**.
    4. Search for **HaCasa Nova**, open it and choose **Download**.
    5. Reload the browser when HACS asks.

    HACS installs the file at `/config/www/community/HaCasa-CB/hacasa-nova.js`, which Home Assistant serves as `/hacsfiles/HaCasa-CB/hacasa-nova.js`. HACS also adds it as a dashboard resource.

=== "Manual"

    1. Download `hacasa-nova.js` and `hacasa-nova-loader.js` from the [latest release](https://github.com/CrilleBaba/HaCasa-CB/releases/latest).
    2. Copy it to `/config/www/hacasa-nova-cb/hacasa-nova.js`.
    3. Their URLs are `/local/hacasa-nova-cb/hacasa-nova-loader.js` (panel, below) and `/local/hacasa-nova-cb/hacasa-nova.js` (dashboard resource). Use those instead of the `/hacsfiles/…` URLs below.
    4. For the card variant, add it as a resource yourself: **Settings → Dashboards → ⋮ → Resources → Add resource**, type *JavaScript module*.

## 2a. Sidebar panel

Add this to `configuration.yaml` and restart Home Assistant:

```yaml
frontend:
  extra_module_url:
    - /hacsfiles/HaCasa-CB/hacasa-nova-loader.js   # loads the HaCasa logo icon for the sidebar

panel_custom:
  - name: hacasa-nova-cb
    url_path: hacasa-cb
    sidebar_title: HaCasa CB
    sidebar_icon: hacasa:logo
    module_url: /hacsfiles/HaCasa-CB/hacasa-nova-loader.js
```

| key | value |
|---|---|
| `name` | must be `hacasa-nova-cb` (the element the file registers) |
| `module_url` | the loader, not the bundle itself: it makes browsers pick up an update after a reload (Home Assistant lets browsers cache `/hacsfiles` for a month) |
| `url_path` | the address: `http://homeassistant.local:8123/hacasa-cb` |
| `sidebar_title` | whatever you like |
| `sidebar_icon` | `hacasa:logo` for the HaCasa logo, or any `mdi:` icon |
| `require_admin` | optional, `true` hides it from non-admin users |

!!! note "The logo icon and `extra_module_url`"
    `hacasa:logo` is an icon that HaCasa Nova registers itself. `extra_module_url` loads the file when Home Assistant starts, so the icon is there before you open the panel. Already have a `frontend:` section (for themes, for example)? Add `extra_module_url` to it rather than adding a second `frontend:`. Without it the panel works fine; use an `mdi:` icon for `sidebar_icon` then.

    The icon works anywhere Home Assistant takes an icon, for example `icon: hacasa:logo` on your own cards.

!!! tip "Make it the start page"
    In the panel go to **More → HaCasa settings → General → HA start page** to open Home Assistant on HaCasa Nova (per user). See [Best experience](best-experience.md) for that, hiding the sidebar and wall tablets.

## 2b. Dashboard card

1. **Settings → Dashboards → Add dashboard → New dashboard from scratch** and open it.
2. Click the pencil, open the view settings and set **View type** to **Panel (single card)**.
3. Add a card and pick **HaCasa Nova**, or use the YAML editor:

```yaml
type: custom:hacasa-nova-cb-card
```

Inside a card the rooms are routed through the URL hash (`/dashboard-home/0#/kitchen`), so the dashboard URL itself never changes.

!!! note "Panel view only"
    The card fills the whole view. In a masonry or sections view it does not have room to work.

Optionally give the card a starting configuration. It is shared by all users, and each user can still change things in the panel settings:

```yaml
type: custom:hacasa-nova-cb-card
config:
  title: Home.
  rooms: [living_room, kitchen, bedroom]
```

## 3. Open it

Open the panel and the [setup wizard](first-run.md) starts. Then add [room photos](photos.md) and you are done.

## Updating

When a new version is out, administrators see a line in the notification row on the home page: **HaCasa Nova 3.x.x · update available**. Tap it to open Home Assistant's update dialog with the **changelog** (all release notes since your version) and an **Install** button. The same dialog is under **Settings → System → Updates → HaCasa Nova**. After installing, reload the browser.

Your settings are stored in Home Assistant, not in the file, so updates never touch them.

!!! note
    The notice comes from the update entity HACS creates (`update.hacasa_nova_cb_update`). Installed without HACS? Then the panel asks GitHub for the latest release, at most twice a day. Turn the notice off under **More → HaCasa settings → General → Check for updates**.
