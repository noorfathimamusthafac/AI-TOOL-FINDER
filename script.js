/**
 * AI Tool Finder - Core Engine
 * Standard Modern Dashboard (No Emojis, Standard SVG Icons, Vibrant Palette, Simple Free/Paid Tiers)
 */

// Storage Keys
const THEME_STORAGE_KEY = 'ai_tool_finder_theme';
const FAVORITES_STORAGE_KEY = 'ai_tool_finder_favorites';

// Full Curated AI Tools Dataset (Simple Free and Paid Tiers)
const DEFAULT_TOOLS = [
  {
    "id": "chatgpt",
    "name": "ChatGPT",
    "category": "AI Chatbots",
    "pricing": "Free",
    "description": "Conversational AI by OpenAI for advanced dialogue, reasoning, writing, coding assistance, and creative ideation.",
    "website": "https://chatgpt.com",
    "featured": true,
    "tags": [
      "Conversation",
      "Assistant",
      "Reasoning"
    ]
  },
  {
    "id": "claude",
    "name": "Claude",
    "category": "AI Chatbots",
    "pricing": "Free",
    "description": "Next-generation AI assistant by Anthropic known for deep reasoning, nuance, large context windows, and code analysis.",
    "website": "https://claude.ai",
    "featured": true,
    "tags": [
      "Reasoning",
      "Analysis",
      "Writing"
    ]
  },
  {
    "id": "gemini",
    "name": "Gemini",
    "category": "AI Chatbots",
    "pricing": "Free",
    "description": "Google's multimodal flagship AI designed to reason seamlessly across text, code, audio, images, and video.",
    "website": "https://gemini.google.com",
    "featured": true,
    "tags": [
      "Multimodal",
      "Google",
      "Research"
    ]
  },
  {
    "id": "deepseek",
    "name": "DeepSeek",
    "category": "AI Chatbots",
    "pricing": "Free",
    "description": "Open-weight reasoning and coding frontier model delivering state-of-the-art math, logic, and code generation.",
    "website": "https://chat.deepseek.com",
    "featured": true,
    "tags": [
      "Open Weights",
      "Reasoning",
      "Mathematics"
    ]
  },
  {
    "id": "grok",
    "name": "Grok",
    "category": "AI Chatbots",
    "pricing": "Paid",
    "description": "Conversational intelligence system by xAI with real-time news search, uncensored perspectives, and image synthesis.",
    "website": "https://x.ai",
    "featured": false,
    "tags": [
      "Real-Time",
      "xAI",
      "Search"
    ]
  },
  {
    "id": "poe",
    "name": "Poe by Quora",
    "category": "AI Chatbots",
    "pricing": "Free",
    "description": "Unified platform providing multi-bot access to Claude 3.5, GPT-4o, Gemini 1.5 Pro, and user-crafted custom personas.",
    "website": "https://poe.com",
    "featured": false,
    "tags": [
      "Multi-Model",
      "Bots",
      "Aggregator"
    ]
  },
  {
    "id": "github-copilot",
    "name": "GitHub Copilot",
    "category": "Coding",
    "pricing": "Paid",
    "description": "AI pair programmer providing context-aware code autocomplete, unit test generation, and CLI terminal assistance.",
    "website": "https://github.com/features/copilot",
    "featured": true,
    "tags": [
      "Autocomplete",
      "Development",
      "Debugging"
    ]
  },
  {
    "id": "cursor",
    "name": "Cursor",
    "category": "Coding",
    "pricing": "Free",
    "description": "AI-first code editor with codebase-wide indexing, natural language editing, multi-file refactoring, and terminal AI.",
    "website": "https://www.cursor.com",
    "featured": true,
    "tags": [
      "IDE",
      "Multi-file",
      "Refactor"
    ]
  },
  {
    "id": "v0",
    "name": "v0 by Vercel",
    "category": "Coding",
    "pricing": "Free",
    "description": "Generative UI system by Vercel that turns natural language prompts into production-ready React, Tailwind, and Next.js code.",
    "website": "https://v0.dev",
    "featured": true,
    "tags": [
      "React",
      "UI Components",
      "Tailwind"
    ]
  },
  {
    "id": "windsurf",
    "name": "Windsurf Editor",
    "category": "Coding",
    "pricing": "Free",
    "description": "Agentic IDE by Codeium featuring Cascade flows, deep repository indexing, and autonomous multi-file refactoring.",
    "website": "https://codeium.com/windsurf",
    "featured": true,
    "tags": [
      "Agentic IDE",
      "Cascade",
      "Multi-File"
    ]
  },
  {
    "id": "replit-agent",
    "name": "Replit Agent",
    "category": "Coding",
    "pricing": "Paid",
    "description": "Autonomous software development agent that plans, writes, debugs, and deploys full-stack apps from natural language.",
    "website": "https://replit.com",
    "featured": false,
    "tags": [
      "Autonomous",
      "Full-Stack",
      "Deployment"
    ]
  },
  {
    "id": "bolt-new",
    "name": "Bolt.new",
    "category": "Coding",
    "pricing": "Free",
    "description": "In-browser AI web development environment by StackBlitz that scaffolds, runs, and edits full-stack web applications.",
    "website": "https://bolt.new",
    "featured": false,
    "tags": [
      "Browser IDE",
      "WebContainer",
      "Full-Stack"
    ]
  },
  {
    "id": "lovable",
    "name": "Lovable",
    "category": "Coding",
    "pricing": "Paid",
    "description": "Full-stack AI software engineer for building scalable web applications from design prompts and collaborative feedback.",
    "website": "https://lovable.dev",
    "featured": false,
    "tags": [
      "Full-Stack",
      "Rapid Prototyping",
      "Builder"
    ]
  },
  {
    "id": "canva-ai",
    "name": "Canva Magic Studio",
    "category": "Image Generation",
    "pricing": "Free",
    "description": "Creative visual suite with generative AI for image synthesis, presentation design, background removal, and editing.",
    "website": "https://www.canva.com",
    "featured": true,
    "tags": [
      "Design",
      "Graphics",
      "Marketing"
    ]
  },
  {
    "id": "midjourney",
    "name": "Midjourney",
    "category": "Image Generation",
    "pricing": "Paid",
    "description": "Premier generative AI art lab known for artistic depth, photorealistic textures, lighting nuance, and stylistic control.",
    "website": "https://www.midjourney.com",
    "featured": true,
    "tags": [
      "Art",
      "Photorealism",
      "Creative"
    ]
  },
  {
    "id": "stable-diffusion",
    "name": "Stable Diffusion",
    "category": "Image Generation",
    "pricing": "Free",
    "description": "Open-weight foundational image generation model ecosystem supporting customizable fine-tunes, LoRAs, and local runs.",
    "website": "https://stability.ai",
    "featured": false,
    "tags": [
      "Open Source",
      "Local AI",
      "Customizable"
    ]
  },
  {
    "id": "flux",
    "name": "FLUX.1",
    "category": "Image Generation",
    "pricing": "Free",
    "description": "Open-weight foundational image generation model by Black Forest Labs renowned for crisp typographic rendering and realism.",
    "website": "https://blackforestlabs.ai",
    "featured": true,
    "tags": [
      "Photorealism",
      "Typography",
      "Open Source"
    ]
  },
  {
    "id": "ideogram",
    "name": "Ideogram 2.0",
    "category": "Image Generation",
    "pricing": "Free",
    "description": "Creative visual synthesis engine tailored for coherent in-image text, typography, graphic design, and brand posters.",
    "website": "https://ideogram.ai",
    "featured": false,
    "tags": [
      "Typography",
      "Graphic Design",
      "Posters"
    ]
  },
  {
    "id": "runway",
    "name": "Runway Gen-3",
    "category": "Video Generation",
    "pricing": "Free",
    "description": "Generative video and creative suite supporting text-to-video, image-to-video, camera motion controls, and VFX tools.",
    "website": "https://runwayml.com",
    "featured": true,
    "tags": [
      "Video Synthesis",
      "Motion",
      "VFX"
    ]
  },
  {
    "id": "sora",
    "name": "Sora",
    "category": "Video Generation",
    "pricing": "Paid",
    "description": "OpenAI's high-definition video model capable of generating complex scenes with realistic physics, characters, and motion.",
    "website": "https://openai.com/sora",
    "featured": true,
    "tags": [
      "Photorealism",
      "High-Definition",
      "OpenAI"
    ]
  },
  {
    "id": "kling-ai",
    "name": "Kling AI",
    "category": "Video Generation",
    "pricing": "Free",
    "description": "Next-generation video synthesis engine generating cinematic physics simulations, 1080p clips, and expressive character motion.",
    "website": "https://klingai.org",
    "featured": true,
    "tags": [
      "Text to Video",
      "Simulation",
      "1080p"
    ]
  },
  {
    "id": "luma-dream-machine",
    "name": "Luma Dream Machine",
    "category": "Video Generation",
    "pricing": "Free",
    "description": "High-fidelity video generation engine creating smooth camera motions, consistent 3D scenes, and rapid cinematic outputs.",
    "website": "https://lumalabs.ai/dream-machine",
    "featured": false,
    "tags": [
      "Cinematic",
      "3D Motion",
      "Camera Control"
    ]
  },
  {
    "id": "perplexity",
    "name": "Perplexity",
    "category": "Research",
    "pricing": "Free",
    "description": "Conversational search and discovery engine delivering structured answers with verified web citations and sources.",
    "website": "https://www.perplexity.ai",
    "featured": true,
    "tags": [
      "Search",
      "Citations",
      "Fact-Checking"
    ]
  },
  {
    "id": "consensus",
    "name": "Consensus",
    "category": "Research",
    "pricing": "Free",
    "description": "AI-powered academic search engine that extracts and aggregates consensus answers directly from peer-reviewed scientific papers.",
    "website": "https://consensus.app",
    "featured": false,
    "tags": [
      "Academic",
      "Peer-Reviewed",
      "Evidence"
    ]
  },
  {
    "id": "elicit",
    "name": "Elicit",
    "category": "Research",
    "pricing": "Free",
    "description": "AI research assistant that automates literature reviews, synthesizes paper claims across 200M+ publications, and extracts data.",
    "website": "https://elicit.com",
    "featured": true,
    "tags": [
      "Literature Review",
      "Academic",
      "Citations"
    ]
  },
  {
    "id": "scite",
    "name": "Scite.ai",
    "category": "Research",
    "pricing": "Paid",
    "description": "Research evaluation platform providing Smart Citations that show whether scientific claims are supported or contrasted.",
    "website": "https://scite.ai",
    "featured": false,
    "tags": [
      "Smart Citations",
      "Peer Review",
      "Verification"
    ]
  },
  {
    "id": "grammarly",
    "name": "Grammarly",
    "category": "Writing",
    "pricing": "Free",
    "description": "AI writing companion providing grammar correction, tone adjustment, conciseness feedback, and contextual rewrite recommendations.",
    "website": "https://www.grammarly.com",
    "featured": false,
    "tags": [
      "Grammar",
      "Clarity",
      "Tone"
    ]
  },
  {
    "id": "jasper",
    "name": "Jasper AI",
    "category": "Writing",
    "pricing": "Paid",
    "description": "Enterprise marketing AI platform that generates brand-aligned blog posts, social campaigns, ads, and SEO content.",
    "website": "https://www.jasper.ai",
    "featured": false,
    "tags": [
      "Marketing",
      "Copywriting",
      "SEO"
    ]
  },
  {
    "id": "deepl",
    "name": "DeepL",
    "category": "Writing",
    "pricing": "Free",
    "description": "High-accuracy neural machine translation and multilingual writing assistant known for natural nuance and idioms.",
    "website": "https://www.deepl.com",
    "featured": false,
    "tags": [
      "Translation",
      "Multilingual",
      "Localization"
    ]
  },
  {
    "id": "copy-ai",
    "name": "Copy.ai",
    "category": "Writing",
    "pricing": "Free",
    "description": "AI platform for go-to-market teams to generate long-form marketing content, social ad copy, and automated outreach sequences.",
    "website": "https://www.copy.ai",
    "featured": false,
    "tags": [
      "Marketing",
      "Copywriting",
      "Workflows"
    ]
  },
  {
    "id": "notion-ai",
    "name": "Notion AI",
    "category": "Productivity",
    "pricing": "Paid",
    "description": "Integrated connected workspace AI for document drafting, meeting summary extraction, and workspace Q&A.",
    "website": "https://www.notion.so/product/ai",
    "featured": false,
    "tags": [
      "Workspace",
      "Notes",
      "Summarization"
    ]
  },
  {
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "category": "Productivity",
    "pricing": "Free",
    "description": "Leading voice AI technology for lifelike speech synthesis, voice cloning, audiobooks, and real-time multilingual dubbing.",
    "website": "https://elevenlabs.io",
    "featured": true,
    "tags": [
      "Voice Synthesis",
      "Audio",
      "Dubbing"
    ]
  },
  {
    "id": "suno",
    "name": "Suno AI",
    "category": "Productivity",
    "pricing": "Free",
    "description": "Generative music system creating full-length songs with vocals, instruments, lyrics, and production from text descriptions.",
    "website": "https://suno.com",
    "featured": true,
    "tags": [
      "Music Synthesis",
      "Audio",
      "Composition"
    ]
  },
  {
    "id": "otter-ai",
    "name": "Otter.ai",
    "category": "Productivity",
    "pricing": "Free",
    "description": "Automated meeting transcription assistant that records audio, generates summaries, and captures action items in real time.",
    "website": "https://otter.ai",
    "featured": false,
    "tags": [
      "Transcription",
      "Meetings",
      "Summarization"
    ]
  },
  {
    "id": "descript",
    "name": "Descript",
    "category": "Productivity",
    "pricing": "Free",
    "description": "All-in-one video and podcast editor where you edit audio and video as simply as editing a text document.",
    "website": "https://www.descript.com",
    "featured": false,
    "tags": [
      "Podcasting",
      "Video Editing",
      "Transcription"
    ]
  },
  {
    "id": "gamma",
    "name": "Gamma App",
    "category": "Productivity",
    "pricing": "Free",
    "description": "Generative canvas for presentations, documents, and web pages with one-click styling and responsive interactive layouts.",
    "website": "https://gamma.app",
    "featured": true,
    "tags": [
      "Presentations",
      "Docs",
      "Interactive"
    ]
  }
];

// App State
const state = {
  tools: [],
  searchQuery: '',
  selectedCategory: 'All',
  selectedPricing: 'All',
  showFeaturedOnly: false,
  showFavoritesOnly: false,
  favorites: new Set()
};

// DOM References
const dom = {
  themeToggleBtn: document.getElementById('theme-toggle'),
  themeIconSun: document.getElementById('theme-icon-sun'),
  themeIconMoon: document.getElementById('theme-icon-moon'),
  themeText: document.getElementById('theme-text'),
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  searchJumpBtn: document.getElementById('search-jump-btn'),
  searchDropdown: document.getElementById('search-dropdown'),
  searchDropdownList: document.getElementById('search-dropdown-list'),
  dropdownCountBadge: document.getElementById('dropdown-count-badge'),
  searchDropdownFooter: document.getElementById('search-dropdown-footer'),
  directorySearchInput: document.getElementById('directory-search-input'),
  categoryPills: document.getElementById('category-pills'),
  pricingFilter: document.getElementById('pricing-filter'),
  toggleFeaturedBtn: document.getElementById('toggle-featured-btn'),
  viewFavoritesBtn: document.getElementById('view-favorites-btn'),
  headerFavBadge: document.getElementById('header-fav-badge'),
  toolsGrid: document.getElementById('tools-grid'),
  emptyState: document.getElementById('empty-state'),
  resultsCountText: document.getElementById('results-count-text'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  brandLink: document.getElementById('brand-link')
};

/* ==========================================================================
   Theme Management (Clean SVG Icons)
   ========================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

  applyTheme(initialTheme);

  dom.themeToggleBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';

  dom.themeIconSun?.classList.toggle('hidden', !isDark);
  dom.themeIconMoon?.classList.toggle('hidden', isDark);

  if (dom.themeText) {
    dom.themeText.textContent = isDark ? 'Light' : 'Dark';
  }
}

/* ==========================================================================
   Favorites Management (Standard LocalStorage)
   ========================================================================== */
function loadFavorites() {
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      state.favorites = new Set(Array.isArray(parsed) ? parsed : []);
    }
  } catch (err) {
    state.favorites = new Set();
  }
  updateFavoritesBadge();
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(state.favorites)));
  } catch (err) {
    console.warn('Failed to save favorites to LocalStorage:', err);
  }
  updateFavoritesBadge();
}

let toastTimeout = null;
function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2400);
}

function toggleFavorite(toolId) {
  const tool = state.tools.find(t => t.id === toolId);
  const toolName = tool ? tool.name : 'Tool';

  if (state.favorites.has(toolId)) {
    state.favorites.delete(toolId);
    showToast(`Removed ${toolName} from favorites`);
  } else {
    state.favorites.add(toolId);
    showToast(`Saved ${toolName} to favorites`);
  }
  saveFavorites();
  renderTools();
}

function updateFavoritesBadge() {
  const count = state.favorites.size;
  if (dom.headerFavBadge) {
    dom.headerFavBadge.textContent = count;
  }
}

/* ==========================================================================
   Data Ingestion & Loading
   ========================================================================== */
async function loadToolsData() {
  try {
    const response = await fetch('data/tools.json?v=4');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      state.tools = data;
    } else {
      state.tools = DEFAULT_TOOLS;
    }
  } catch (err) {
    state.tools = DEFAULT_TOOLS;
  }
  updateCategoryPillsCount();
  renderTools();
}

function updateCategoryPillsCount() {
  const categoryCounts = {};
  state.tools.forEach(tool => {
    categoryCounts[tool.category] = (categoryCounts[tool.category] || 0) + 1;
  });

  dom.categoryPills?.querySelectorAll('.pill').forEach(pill => {
    const cat = pill.getAttribute('data-category');
    const count = cat === 'All' ? state.tools.length : (categoryCounts[cat] || 0);
    const countSpan = pill.querySelector('.pill-count');
    if (countSpan) {
      countSpan.textContent = count;
    }
  });
}

/* ==========================================================================
   Filtering & Search Pipeline
   ========================================================================== */
function getFilteredTools() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = state.tools.filter(tool => {
    // 1. Text Search
    if (query) {
      const nameMatch = tool.name.toLowerCase().includes(query);
      const descMatch = tool.description.toLowerCase().includes(query);
      const catMatch = tool.category.toLowerCase().includes(query);
      const tagMatch = tool.tags?.some(tag => tag.toLowerCase().includes(query));

      if (!nameMatch && !descMatch && !catMatch && !tagMatch) {
        return false;
      }
    }

    // 2. Category Filter
    if (state.selectedCategory !== 'All' && tool.category !== state.selectedCategory) {
      return false;
    }

    // 3. Pricing Filter (Simple Free / Paid)
    if (state.selectedPricing !== 'All' && tool.pricing !== state.selectedPricing) {
      return false;
    }

    // 4. Featured Only Filter
    if (state.showFeaturedOnly && !tool.featured) {
      return false;
    }

    // 5. Favorites Only Filter
    if (state.showFavoritesOnly && !state.favorites.has(tool.id)) {
      return false;
    }

    return true;
  });

  // Relevance Ranking: When searching, bring exact & most relevant matches directly to the front
  if (query) {
    filtered.sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();

      // 1. Exact name match comes first
      if (nameA === query && nameB !== query) return -1;
      if (nameA !== query && nameB === query) return 1;

      // 2. Starts with name comes second
      const startsA = nameA.startsWith(query);
      const startsB = nameB.startsWith(query);
      if (startsA && !startsB) return -1;
      if (!startsA && startsB) return 1;

      // 3. Name contains query
      const incA = nameA.includes(query);
      const incB = nameB.includes(query);
      if (incA && !incB) return -1;
      if (!incA && incB) return 1;

      // 4. Exact tag match
      const tagA = a.tags?.some(t => t.toLowerCase() === query);
      const tagB = b.tags?.some(t => t.toLowerCase() === query);
      if (tagA && !tagB) return -1;
      if (!tagA && tagB) return 1;

      return 0;
    });
  }

  return filtered;
}

/* ==========================================================================
   Helper Utilities (Monogram & Badges)
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function highlightMatches(text, query) {
  const safeText = escapeHtml(text);
  if (!query) return safeText;
  const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${safeQuery})`, 'gi');
  return safeText.replace(regex, '<mark class="search-highlight">$1</mark>');
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getCategoryThemeClass(category) {
  switch (category.toLowerCase()) {
    case 'ai chatbots': return 'card-theme-chatbots';
    case 'coding': return 'card-theme-coding';
    case 'writing': return 'card-theme-writing';
    case 'research': return 'card-theme-research';
    case 'image generation': return 'card-theme-image';
    case 'video generation': return 'card-theme-video';
    case 'productivity': return 'card-theme-productivity';
    default: return 'card-theme-default';
  }
}

function getMonogramClass(category) {
  switch (category.toLowerCase()) {
    case 'ai chatbots': return 'mono-chatbots';
    case 'coding': return 'mono-coding';
    case 'writing': return 'mono-writing';
    case 'research': return 'mono-research';
    case 'image generation': return 'mono-image';
    case 'video generation': return 'mono-video';
    case 'productivity': return 'mono-productivity';
    default: return 'mono-default';
  }
}

function getCategoryTagClass(category) {
  switch (category.toLowerCase()) {
    case 'ai chatbots': return 'tag-chatbots';
    case 'coding': return 'tag-coding';
    case 'writing': return 'tag-writing';
    case 'research': return 'tag-research';
    case 'image generation': return 'tag-image';
    case 'video generation': return 'tag-video';
    case 'productivity': return 'tag-productivity';
    default: return 'tag-default';
  }
}

function getPricingBadgeClass(pricing) {
  return pricing.toLowerCase() === 'paid' ? 'pricing-paid' : 'pricing-free';
}

/* ==========================================================================
   Search Dropdown & Viewport Navigation (Bring Search to Front)
   ========================================================================== */
function scrollToDirectory(targetToolId = null) {
  dom.searchDropdown?.classList.add('hidden');

  if (targetToolId) {
    const card = document.querySelector(`.tool-card[data-id="${targetToolId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('card-flash-highlight');
      void card.offsetWidth; // Trigger DOM reflow
      card.classList.add('card-flash-highlight');
      setTimeout(() => card.classList.remove('card-flash-highlight'), 2000);
      return;
    }
  }

  const target = document.getElementById('directory-block') || document.getElementById('categories-block');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderSearchDropdown(filteredTools) {
  if (!dom.searchDropdown || !dom.searchDropdownList) return;

  const query = state.searchQuery.trim();
  if (!query) {
    dom.searchDropdown.classList.add('hidden');
    return;
  }

  dom.searchDropdown.classList.remove('hidden');
  if (dom.dropdownCountBadge) {
    dom.dropdownCountBadge.textContent = `${filteredTools.length} ${filteredTools.length === 1 ? 'match' : 'matches'}`;
  }

  if (filteredTools.length === 0) {
    dom.searchDropdownList.innerHTML = `
      <div class="dropdown-empty-msg">
        No systems found matching "${escapeHtml(query)}". Try another capability or term.
      </div>
    `;
    return;
  }

  const topMatches = filteredTools.slice(0, 5);
  dom.searchDropdownList.innerHTML = topMatches.map(tool => {
    const mono = getInitials(tool.name);
    const monoClass = getMonogramClass(tool.category);
    const tagClass = getCategoryTagClass(tool.category);
    const pricingClass = getPricingBadgeClass(tool.pricing);
    const highlightedName = highlightMatches(tool.name, query);

    return `
      <div class="dropdown-item" data-tool-id="${escapeHtml(tool.id)}" role="option" tabindex="0">
        <div class="dropdown-item-left">
          <div class="dropdown-item-mono ${monoClass}">${mono}</div>
          <div class="dropdown-item-info">
            <span class="dropdown-item-name">${highlightedName}</span>
            <div class="dropdown-item-meta">
              <span class="dropdown-item-category ${tagClass}">${tool.category}</span>
              <span class="dropdown-item-pricing ${pricingClass}">${tool.pricing}</span>
            </div>
          </div>
        </div>
        <div class="dropdown-item-right">
          <a href="${tool.website}" target="_blank" rel="noopener noreferrer" class="dropdown-visit-btn" onclick="event.stopPropagation()">
            <span>Visit</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   Rendering View
   ========================================================================== */
function renderTools() {
  const filtered = getFilteredTools();
  const total = state.tools.length;

  // Render Live Instant Dropdown (brings matches to front immediately)
  renderSearchDropdown(filtered);

  // Keep both search inputs in sync
  if (dom.searchInput && dom.searchInput.value !== state.searchQuery) {
    dom.searchInput.value = state.searchQuery;
  }
  if (dom.directorySearchInput && dom.directorySearchInput.value !== state.searchQuery) {
    dom.directorySearchInput.value = state.searchQuery;
  }

  // Status text update
  let statusText = `Showing ${filtered.length} of ${total} tools`;
  if (state.searchQuery.trim()) {
    statusText = `Found ${filtered.length} ${filtered.length === 1 ? 'tool' : 'tools'} matching "${escapeHtml(state.searchQuery.trim())}"`;
  } else if (state.showFavoritesOnly) {
    statusText = `Showing ${filtered.length} favorite tools`;
  } else if (state.selectedCategory !== 'All') {
    statusText = `Showing ${filtered.length} tools in ${state.selectedCategory}`;
  }
  if (dom.resultsCountText) {
    dom.resultsCountText.innerHTML = statusText;
  }

  // Active filters reset button visibility
  const hasActiveFilters = Boolean(
    state.searchQuery ||
    state.selectedCategory !== 'All' ||
    state.selectedPricing !== 'All' ||
    state.showFeaturedOnly ||
    state.showFavoritesOnly
  );
  dom.resetFiltersBtn?.classList.toggle('hidden', !hasActiveFilters);

  if (!dom.toolsGrid) return;
  dom.toolsGrid.innerHTML = '';

  // Handle Empty State
  if (filtered.length === 0) {
    dom.emptyState?.classList.remove('hidden');
    dom.toolsGrid.classList.add('hidden');

    const emptyTitle = dom.emptyState?.querySelector('.empty-title');
    const emptyMsg = dom.emptyState?.querySelector('.empty-message');

    if (state.showFavoritesOnly) {
      if (emptyTitle) emptyTitle.textContent = 'No Favorite Tools Saved Yet';
      if (emptyMsg) emptyMsg.textContent = 'Click the bookmark icon on any AI tool card to save it to your favorites.';
    } else {
      if (emptyTitle) emptyTitle.textContent = 'No Tools Found';
      if (emptyMsg) emptyMsg.textContent = 'No results match your active search and filter criteria. Try clearing some filters.';
    }
    return;
  }

  dom.emptyState?.classList.add('hidden');
  dom.toolsGrid.classList.remove('hidden');

  // Render Tool Cards
  const activeQuery = state.searchQuery.trim();

  filtered.forEach(tool => {
    const isFav = state.favorites.has(tool.id);
    const monogram = getInitials(tool.name);
    const themeClass = getCategoryThemeClass(tool.category);
    const monoClass = getMonogramClass(tool.category);
    const tagClass = getCategoryTagClass(tool.category);
    const pricingClass = getPricingBadgeClass(tool.pricing);
    const displayName = highlightMatches(tool.name, activeQuery);
    const displayDesc = highlightMatches(tool.description, activeQuery);

    const card = document.createElement('article');
    card.className = `tool-card ${themeClass} fade-in-up is-visible`;
    card.setAttribute('data-id', tool.id);

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-group">
          <div class="tool-monogram ${monoClass}" aria-hidden="true">${monogram}</div>
          <div class="tool-name-container">
            <h3 class="tool-name">${displayName}</h3>
            ${
              tool.featured
                ? `<span class="featured-indicator" title="Featured Tool">
                     <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5">
                       <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                     </svg>
                   </span>`
                : ''
            }
          </div>
        </div>
        <button
          class="fav-btn ${isFav ? 'favorited' : ''}"
          aria-label="${isFav ? 'Remove from favorites' : 'Save to favorites'}"
          data-tool-id="${tool.id}"
          title="${isFav ? 'Remove from favorites' : 'Save tool'}"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>

      <div class="card-badges">
        <span class="category-tag ${tagClass}">${tool.category}</span>
        <span class="pricing-badge ${pricingClass}">${tool.pricing}</span>
      </div>

      <p class="card-description">${displayDesc}</p>

      ${
        tool.tags && tool.tags.length > 0
          ? `<div class="tool-tags">
              ${tool.tags.map(t => `<button class="tool-subtag" data-tag="${escapeHtml(t)}" title="Filter by #${escapeHtml(t)}">#${t}</button>`).join('')}
            </div>`
          : ''
      }

      <div class="card-footer">
        <a
          href="${tool.website}"
          target="_blank"
          rel="noopener noreferrer"
          class="visit-btn"
          aria-label="Visit ${tool.name} official website"
        >
          <span>Visit Platform</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </div>
    `;

    // Favorite toggle listener
    const favBtn = card.querySelector('.fav-btn');
    favBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(tool.id);
    });

    dom.toolsGrid.appendChild(card);
  });
}

/* ==========================================================================
   Event Handlers Setup
   ========================================================================== */
function setupEventListeners() {
  // Global Keyboard Shortcut: '/' or 'Ctrl+K' to focus search, 'Escape' to clear
  document.addEventListener('keydown', (e) => {
    const isInputFocused = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);

    if (e.key === '/' && !isInputFocused) {
      e.preventDefault();
      dom.searchInput?.focus();
      dom.searchInput?.select();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dom.searchInput?.focus();
      dom.searchInput?.select();
    } else if (e.key === 'Escape' && document.activeElement === dom.searchInput) {
      if (state.searchQuery) {
        state.searchQuery = '';
        if (dom.searchInput) dom.searchInput.value = '';
        dom.clearSearchBtn?.classList.add('hidden');
        dom.searchDropdown?.classList.add('hidden');
        renderTools();
      }
      dom.searchInput?.blur();
    }
  });

  // Interactive clickable subtags (instant filter)
  dom.toolsGrid?.addEventListener('click', (e) => {
    const tagBtn = e.target.closest('.tool-subtag');
    if (tagBtn) {
      e.stopPropagation();
      const tag = tagBtn.getAttribute('data-tag');
      if (tag) {
        state.searchQuery = tag;
        if (dom.searchInput) dom.searchInput.value = tag;
        dom.clearSearchBtn?.classList.remove('hidden');
        renderTools();
        showToast(`Filtered by #${tag}`);
        dom.searchInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  // 1. Hero Search Input
  dom.searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (dom.directorySearchInput) dom.directorySearchInput.value = state.searchQuery;
    dom.clearSearchBtn?.classList.toggle('hidden', state.searchQuery.length === 0);
    renderTools();
  });

  // Focus on hero search input re-opens dropdown if there's an active query
  dom.searchInput?.addEventListener('focus', () => {
    if (state.searchQuery.trim().length > 0) {
      renderTools();
    }
  });

  // Enter key on Hero Search jumps smoothly down to directory view
  dom.searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      scrollToDirectory();
    }
  });

  // Jump button in Hero Search bar
  dom.searchJumpBtn?.addEventListener('click', () => {
    scrollToDirectory();
  });

  // Directory In-Line Quick Search Input
  dom.directorySearchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (dom.searchInput) dom.searchInput.value = state.searchQuery;
    dom.clearSearchBtn?.classList.toggle('hidden', state.searchQuery.length === 0);
    renderTools();
  });

  dom.directorySearchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      scrollToDirectory();
    }
  });

  // Search Dropdown List item click
  dom.searchDropdownList?.addEventListener('click', (e) => {
    const item = e.target.closest('.dropdown-item');
    if (item) {
      const toolId = item.getAttribute('data-tool-id');
      if (toolId) {
        scrollToDirectory(toolId);
      }
    }
  });

  // Search Dropdown Footer click
  dom.searchDropdownFooter?.addEventListener('click', () => {
    scrollToDirectory();
  });

  // Close search dropdown on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box-wrapper')) {
      dom.searchDropdown?.classList.add('hidden');
    }
  });

  // Clear search button
  dom.clearSearchBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    if (dom.searchInput) dom.searchInput.value = '';
    if (dom.directorySearchInput) dom.directorySearchInput.value = '';
    dom.clearSearchBtn?.classList.add('hidden');
    dom.searchDropdown?.classList.add('hidden');
    dom.searchInput?.focus();
    renderTools();
  });

  // 2. Category pills
  dom.categoryPills?.addEventListener('click', (e) => {
    const target = e.target.closest('.pill');
    if (!target) return;

    dom.categoryPills.querySelectorAll('.pill').forEach(pill => {
      pill.classList.remove('active');
      pill.setAttribute('aria-selected', 'false');
    });
    target.classList.add('active');
    target.setAttribute('aria-selected', 'true');

    state.selectedCategory = target.getAttribute('data-category') || 'All';
    renderTools();
  });

  // 3. Pricing filter
  dom.pricingFilter?.addEventListener('change', (e) => {
    state.selectedPricing = e.target.value;
    renderTools();
  });

  // 4. Featured filter toggle
  dom.toggleFeaturedBtn?.addEventListener('click', () => {
    state.showFeaturedOnly = !state.showFeaturedOnly;
    dom.toggleFeaturedBtn.classList.toggle('active', state.showFeaturedOnly);
    dom.toggleFeaturedBtn.setAttribute('aria-pressed', String(state.showFeaturedOnly));
    renderTools();
  });

  // 5. Favorites view toggle
  dom.viewFavoritesBtn?.addEventListener('click', () => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    dom.viewFavoritesBtn.classList.toggle('active-filter', state.showFavoritesOnly);
    renderTools();
  });

  // 6. Reset Filters
  const resetAllFilters = () => {
    state.searchQuery = '';
    state.selectedCategory = 'All';
    state.selectedPricing = 'All';
    state.showFeaturedOnly = false;
    state.showFavoritesOnly = false;

    if (dom.searchInput) dom.searchInput.value = '';
    dom.clearSearchBtn?.classList.add('hidden');

    if (dom.pricingFilter) dom.pricingFilter.value = 'All';
    dom.toggleFeaturedBtn?.classList.remove('active');
    dom.toggleFeaturedBtn?.setAttribute('aria-pressed', 'false');

    dom.viewFavoritesBtn?.classList.remove('active-filter');

    dom.categoryPills?.querySelectorAll('.pill').forEach(pill => {
      const isAll = pill.getAttribute('data-category') === 'All';
      pill.classList.toggle('active', isAll);
      pill.setAttribute('aria-selected', String(isAll));
    });

    renderTools();
  };

  dom.resetFiltersBtn?.addEventListener('click', resetAllFilters);
  dom.emptyResetBtn?.addEventListener('click', resetAllFilters);
  dom.brandLink?.addEventListener('click', (e) => {
    e.preventDefault();
    resetAllFilters();
  });

  // 7. Spotlight Links Quick Filter
  document.querySelectorAll('.spotlight-link[data-filter]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetCategory = link.getAttribute('data-filter');
      if (!targetCategory) return;

      // Update Category Pills UI
      dom.categoryPills?.querySelectorAll('.pill').forEach(pill => {
        const isMatch = pill.getAttribute('data-category') === targetCategory;
        pill.classList.toggle('active', isMatch);
        pill.setAttribute('aria-selected', String(isMatch));
      });

      state.selectedCategory = targetCategory;
      renderTools();
    });
  });

  // 8. Header Blur / Shadow On Scroll
  const appHeader = document.getElementById('app-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 25) {
      appHeader?.classList.add('scrolled');
    } else {
      appHeader?.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   Smooth Scroll Animations (Dubai Future Week Inspired)
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in-up');
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, Number(delay));
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadFavorites();
  setupEventListeners();
  loadToolsData();
  initScrollAnimations();
  console.log('AI Tool Finder: Dubai Future Week inspired visual experience active.');
});
