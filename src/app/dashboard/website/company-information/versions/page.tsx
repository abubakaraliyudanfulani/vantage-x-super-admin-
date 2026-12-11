
async function restoreVersion(version: CompanyVersion) {
  const confirmed = window.confirm(
    `Restore company information from Version ${version.version_number}?\n\nA safety backup of the current information will be created first.`
  );

  if (!confirmed) return;

  setError("");
  setMessage("");

  try {
    const response = await fetch(
      `/api/company-information/versions/${version.id}`,
      { method: "POST" }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to restore this version.");
    }

    setMessage(
      `${result.message} Safety backup: Version ${result.safety_backup_version}.`
    );

    setSelected(null);
    setSnapshot(null);
    await loadVersions();
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Unable to restore this version."
    );
  }
}
