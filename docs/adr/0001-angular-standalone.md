# Angular standalone components

v1 is built as an Angular 17 application using standalone components and route-level lazy
loading, with no NgModules. Each feature component declares its own imports, which keeps
features self-contained and lets routes load on demand. The scaffold already follows this
shape; a traditional NgModule architecture would add shared-module plumbing without a
benefit at this size.

**Considered Options**: NgModule-based Angular architecture (rejected: ceremony without a
shared-module need); a non-Angular SPA framework (rejected: scaffold and team context are
already Angular).

**Consequences**: Shared services must be provided at root or route level; there is no
single application module in which to register common UI modules.
