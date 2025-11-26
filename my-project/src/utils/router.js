// Router ساده برای مدیریت مسیرها
import { store } from "./store";

function createRouter() {
  let routes = {};
  let currentRoute = "";
  let currentParams = {};

  // ثبت یک route جدید
  function addRoute(path, component) {
    routes[path] = component;
  }

  // تبدیل مسیر به pattern (مثلا /product/:id)
  function pathToRegex(path) {
    const keys = [];
    const pattern = path
      .replace(/\//g, "\\/")
      .replace(/:(\w+)/g, (match, key) => {
        keys.push(key);
        return "([^\\/]+)";
      });

    return {
      pattern: new RegExp(`^${pattern}$`),
      keys,
    };
  }

  function matchRoute(path) {
    for (const routePath in routes) {
      const { pattern, keys } = pathToRegex(routePath);
      const match = path.match(pattern);

      if (match) {
        const params = {};
        keys.forEach((key, index) => {
          params[key] = match[index + 1];
        });
        return {
          component: routes[routePath],
          params,
        };
      }
    }
    return null;
  }

  function getPath() {
    const pathname = window.location.pathname;
    return pathname === "/" ? "/" : pathname;
  }

  // گرفتن query string از URL
  function getQueryParams() {
    const searchParams = new URLSearchParams(window.location.search);
    const params = {};
    for (const [key, value] of searchParams.entries()) {
      params[key] = value;
    }
    return params;
  }

  function navigate(path) {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    window.history.pushState({}, "", normalizedPath);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  // رندر کردن کامپوننت فعلی
  async function render(container) {
    const path = getPath();
    const matched = matchRoute(path);

    if (matched) {
      currentRoute = path;
      // ترکیب params داینامیک (مثل :id) با query string
      currentParams = { ...matched.params, ...getQueryParams() };

      store.setState("currentRoute", path);
      store.setState("routeParams", currentParams);

      container.innerHTML = "";

      const componentElement = await matched.component(currentParams);

      if (componentElement instanceof Node) {
        container.appendChild(componentElement);
      } else {
        console.error("Component did not return a DOM Node:", componentElement);
        container.innerHTML =
          "<div class='p-6 text-center text-red-500'>Component error</div>";
      }
    } else {
      if (path !== "/") {
        navigate("/");
      } else {
        container.innerHTML =
          "<div class='p-6 text-center text-red-500'>404 - Page Not Found</div>";
      }
    }
  }

  function init(container) {
    const handleRouteChange = async () => {
      await render(container);
    };

    window.addEventListener("popstate", handleRouteChange);

    const checkPathInterval = setInterval(() => {
      const currentPath = getPath();
      if (currentPath !== currentRoute) {
        handleRouteChange();
      }
    }, 200);

    window.addEventListener("beforeunload", () => {
      clearInterval(checkPathInterval);
    });

    window.addEventListener("focus", () => {
      const currentPath = getPath();
      if (currentPath !== currentRoute) {
        handleRouteChange();
      }
    });

    // رندر اولیه
    handleRouteChange();
  }

  function getCurrentRoute() {
    return currentRoute;
  }

  function getCurrentParams() {
    return currentParams;
  }

  return {
    addRoute,
    navigate,
    init,
    getCurrentRoute,
    getCurrentParams,
  };
}

export const router = createRouter();