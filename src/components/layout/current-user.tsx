import { Popover } from "antd";
import { CustomAvatar } from "../custom-avatar";
import { useGetIdentity } from "@refinedev/core";

import type { User } from "@graphql/schema.types";

export const CurrentUser = () => {
  const { data: user } = useGetIdentity<User>({});
  return (
    <Popover
      placement="bottomRight"
      trigger="click"
      title="Current User"
      style={{zIndex:9999, padding:0}}
    >
      <CustomAvatar />
    </Popover>
  );
};
