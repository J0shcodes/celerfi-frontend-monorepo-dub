export default filenames => {
  const apps = new Set();
  const packages = new Set();
  const tasks = [];

  // 🧠 Categorize changed files
  for (const file of filenames) {
    if (file.startsWith("apps/")) {
      const [, appName] = file.split("/");
      apps.add(appName);
    } else if (file.startsWith("packages/")) {
      const [, pkgName] = file.split("/");
      packages.add(pkgName);
    }
  }

  // -----------------------------
  // 1️⃣ Apps (Next.js workspaces)
  // -----------------------------
  for (const app of apps) {
    const files = filenames.filter(f => f.startsWith(`apps/${app}/`));
    const filesArg = files.join(" ");
    tasks.push(
      `echo "🧩 Linting app: ${app}"`,
      `pnpm --filter ${app} exec eslint --fix --max-warnings 0 --no-warn-ignored ${filesArg}`,
      `pnpm --filter ${app} exec prettier --write ${filesArg}`
    );
  }

  // -----------------------------
  // 2️⃣ Packages (shared React libs)
  // -----------------------------
  for (const pkg of packages) {
    const files = filenames.filter(f => f.startsWith(`packages/${pkg}/`));
    const filesArg = files.join(" ");
    tasks.push(
      `echo "📦 Linting package: ${pkg}"`,
      `pnpm --filter ${pkg} exec eslint --fix --no-inline-config ${filesArg}`,
      `pnpm --filter ${pkg} exec prettier --write ${filesArg}`
    );
  }

  // -----------------------------
  // 3️⃣ Tests
  // -----------------------------
  // const sources = filenames.filter(
  //   f =>
  //     f.match(/\.(js|jsx|ts|tsx)$/) &&
  //     !f.match(/\.(test|spec)\.(js|jsx|ts|tsx)$/)
  // );
  // if (sources.length > 0) {
  //   tasks.push(`pnpm exec vitest related --passWithNoTests ${sources.join(" ")}`);
  // }

  // const testFiles = filenames.filter(f =>
  //   f.match(/\.(test|spec)\.(js|jsx|ts|tsx)$/)
  // );
  // if (testFiles.length > 0) {
  //   tasks.push(`pnpm exec vitest run --passWithNoTests ${testFiles.join(" ")}`);
  // }

  // -----------------------------
  // 4️⃣ Format JSON / Markdown / YAML
  // -----------------------------
  const miscFiles = filenames.filter(f =>
    f.match(/\.(json|yml|yaml|md)$/)
  );
  const safe = miscFiles.filter(
    f => !/pnpm-lock\.yaml|package-lock\.json/.test(f)
  );
  if (safe.length > 0) {
    tasks.push(`pnpm exec prettier --write ${safe.join(" ")}`);
  }

  // -----------------------------
  // 5️⃣ Validate Tailwind / Env / Schema
  // -----------------------------
  filenames.forEach(f => {
    if (f.match(/^tailwind\.config\.(js|ts|mjs)$/)) {
      tasks.push(`pnpm build:css`);
    } 
    // else if (f.match(/\.env/)) {
    //   tasks.push(`node scripts/validate-env.js ${f}`);
    // } 
    else if (f.endsWith(".schema.json")) {
      tasks.push(`pnpm exec ajv compile -s ${f}`);
    }
  });

  return tasks;
};
