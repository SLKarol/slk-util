import { Container } from "@mantine/core";
import { useParams } from "react-router-dom";

import { YAPLAKAL_TAB_PARAM_NAME } from "@pages/lib/routeConstants";

import { YaPost } from "./YaPost";
import { YaSelectMaterials } from "./YaSelectMaterials";

import styles from "@renderer-shared/ui/containers.module.css";

/**
 * Маршрут выбранной вкладки.
 */
export const YaPageCurrentTab = () => {
  const params = useParams();
  return (
    <Container
      size="lg"
      pb="1rem"
      pt="1rem"
      w="100%"
      className={styles.containerMainContent}
    >
      {params[YAPLAKAL_TAB_PARAM_NAME] === "select" && <YaSelectMaterials />}
      {params[YAPLAKAL_TAB_PARAM_NAME] === "post" && <YaPost />}
    </Container>
  );
};
