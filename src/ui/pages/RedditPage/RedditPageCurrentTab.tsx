import { Container } from "@mantine/core";
import { useParams } from "react-router-dom";

import { REDDIT_TAB_PARAM_NAME } from "@pages/lib/routeConstants";

import { RedditPost } from "./RedditPost";
import { RedditSelectMaterials } from "./RedditSelectMaterials";

import styles from "@renderer-shared/ui/containers.module.css";

/**
 * Маршрут выбранной вкладки.
 */
export const RedditPageCurrentTab = () => {
  const params = useParams();
  return (
    <Container
      size="lg"
      pb="1rem"
      pt="1rem"
      w="100%"
      className={styles.containerMainContent}
    >
      {params[REDDIT_TAB_PARAM_NAME] === "select" && <RedditSelectMaterials />}
      {params[REDDIT_TAB_PARAM_NAME] === "post" && <RedditPost />}
    </Container>
  );
};
