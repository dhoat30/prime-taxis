import React from "react";
import styled from "@emotion/styled";
function Button({ onClick, children, align, color, variant, className }) {
  return (
    <Container onClick={onClick} align={align} color={color} variant={variant} className={className}>
      <span>{children}</span>
    </Container>
  );
}

export default Button;
const Container = styled.button`
  position: relative;
  z-index: 2;
  overflow: hidden;
  vertical-align: middle;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 60px;
  text-transform: uppercase;
  text-align: center;
  background-color: ${(props) =>
    props.variant === "outlined" ? "transparent" : props.color === "dark" ? "var(--dark-primary)" : "var(--light-primary)"};
  color: ${(props) =>
    props.variant === "outlined" ? "var(--dark-primary)" : props.color === "dark" ? "var(--dark-on-primary)" : "var(--light-on-primary)"};
  font-size: 1rem;
  font-weight: 600;
  line-height: 1;
  padding: 18px 24px;
  border-radius: var(--button-radius);
  border: 2px solid var(--dark-primary);
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
  cursor: pointer;
  span {
    display: inline-block;
    color: inherit;
  }
  &:hover {
    background-color: ${(props) =>
      props.color === "dark"
        ? "var(--dark-on-primary)"
        : "var(--light-on-surface)"};

    border: 2px solid var(--dark-on-primary);

    span {
      color: ${(props) =>
        props.color === "dark"
          ? "var(--dark-primary)"
          : "var(--dark-on-surface)"};
    }
  }
  &:focus-visible {
    outline: 3px solid var(--dark-primary);
    outline-offset: 3px;
  }
`;
