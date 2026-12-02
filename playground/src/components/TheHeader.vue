<script setup lang="ts">
import ThemeSwitch from "./ui/ThemeSwitch.vue";
import { useRoute } from "vue-router";
const route = useRoute();
</script>

<template>
  <header class="sticky-top">
    <nav class="navbar lg:navbar-expand" aria-label="Global navigation">
      <div class="container-fluid container-max-width">
        <div class="navbar-brand me-auto lg:me-xlarge">
          <RouterLink class="stretched-link" to="/">
            <img
              src="../assets/img/orange-logo.svg"
              width="50"
              height="50"
              alt="OUDS Web - Back to Home"
              loading="lazy"
            />
          </RouterLink>
          <h1 class="title">OUDS Web</h1>
        </div>
        <button
          class="navbar-toggler collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target=".global-header-1"
          aria-controls="global-header-1.1 global-header-1.2"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="global-header-1.1" class="navbar-collapse collapse lg:me-auto global-header-1">
          <ul class="navbar-nav">
            <li class="nav-item" :aria-current="route.path === '/' ? 'page' : undefined">
              <RouterLink class="nav-link" to="/">Get started</RouterLink>
            </li>
            <li class="nav-item" :aria-current="route.path === '/components' ? 'page' : undefined">
              <RouterLink class="nav-link" to="/components"> Components </RouterLink>
            </li>
          </ul>
        </div>
        <div id="global-header-1.2" class="navbar-collapse collapse global-header-1">
          <ul class="navbar-nav">
            <ThemeSwitch />
            <li class="nav-item">
              <a
                class="nav-link nav-icon"
                href="https://github.com/nilloq/ouds-web"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub project"
                title="GitHub project"
              >
                <svg
                  viewBox="0 0 16 16"
                  width="20"
                  height="20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38l-.01-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.16-.89-1.16-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.72 1.21 1.88.86 2.34.66.07-.52.28-.86.51-1.06-1.78-.2-3.64-.89-3.64-3.96 0-.88.31-1.6.82-2.16-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.85c.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.16 0 3.08-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>
