import { serverFetch } from "../utils/serverFetch";

export const getNavigationData = async () => {
  return serverFetch("/api/layout", {
    revalidate: 86400,
  });
};
