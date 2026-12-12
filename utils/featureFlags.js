// Filecoin deprecation experiment. Build with NEXT_PUBLIC_HIDE_FILECOIN=true to show the Filecoin plans
// as "IPFS" and drop Filecoin from the site copy. Unset it and redeploy to roll back.
export const hideFilecoin = process.env.NEXT_PUBLIC_HIDE_FILECOIN === "true";
