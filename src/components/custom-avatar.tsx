import React from "react";
import { Avatar as AntdAvatar, AvatarProps } from "antd";

type Props =AvatarProps &{
    name: string;
}
export const CustomAvatar = ({name,style,...rest}:Props) => {
  return (
    <AntdAvatar
      alt={"Logged in user"}
      size="small"
      style={{
        backgroundColor: "#87d068",
        color: "#fff",
        fontWeight: "bold",
        display: "flex",
        alignItems: "center",
        border: "none",
      }}
    >
      eM
    </AntdAvatar>
  );
};
