import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("framer-motion", () => {
  const React = require("react");
  const tags = [
    "motion.div",
    "motion.header",
    "motion.footer",
    "motion.button",
    "motion.span",
    "motion.p",
    "motion.h1",
    "motion.h2",
    "motion.aside",
    "motion.img",
    "motion.a",
    "motion.li",
  ];
  const motion: Record<string, React.FC<React.PropsWithChildren<Record<string, unknown>>>> = {};
  tags.forEach((tag) => {
    const el = tag.replace("motion.", "");
    motion[el] = ({ children, ...props }) => {
      const {
        initial,
        animate,
        exit,
        transition,
        whileHover,
        whileTap,
        whileInView,
        variants,
        viewport,
        layout,
        layoutId,
        ...rest
      } = props;
      return React.createElement(el, rest, children);
    };
  });
  return {
    motion,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => (
      <>{children}</>
    ),
  };
});

jest.mock("recharts", () => ({
  ResponsiveContainer: ({ children }: { children?: React.ReactNode }) => (
    <div data-testid="chart-container">{children}</div>
  ),
  AreaChart: () => null,
  Area: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
  PieChart: () => null,
  Pie: () => null,
  Cell: () => null,
  BarChart: () => null,
  Bar: () => null,
}));

test("affiche le tableau de bord EduERP", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /ERP Scolaire Associatif/i })
  ).toBeInTheDocument();
});
