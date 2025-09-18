import type { NextConfig } from "next";
import type { Configuration, RuleSetRule } from "webpack";

const nextConfig: NextConfig = {
  images: {
    qualities: [100],
  },
  webpack(config: Configuration) {
    const fileLoaderRule = config.module?.rules?.find(
      (rule): rule is RuleSetRule =>
        typeof rule === "object" &&
        rule !== null &&
        "test" in rule &&
        rule.test instanceof RegExp &&
        rule.test.test(".svg"),
    );

    if (fileLoaderRule) {
      const existingNot = Array.isArray(
        (fileLoaderRule.resourceQuery as any)?.not,
      )
        ? (fileLoaderRule.resourceQuery as any).not
        : [];

      config.module?.rules?.push(
        {
          ...fileLoaderRule,
          test: /\.svg$/i,
          resourceQuery: /url/,
        },
        {
          test: /\.svg$/i,
          issuer: fileLoaderRule.issuer,
          resourceQuery: {
            not: [...existingNot, /url/],
          },
          use: [
            {
              loader: "@svgr/webpack",
              options: {
                icon: true,
                svgo: true,
                svgoConfig: {
                  plugins: [
                    {
                      name: "preset-default",
                      params: {
                        overrides: {
                          convertColors: {
                            currentColor: true,
                          },
                        },
                      },
                    },
                    {
                      name: "removeViewBox",
                      active: false,
                    },
                    {
                      name: "removeDimensions",
                      active: true,
                    },
                  ],
                },
              },
            },
          ],
        },
      );

      fileLoaderRule.exclude = /\.svg$/i;
    }

    return config;
  },
};

export default nextConfig;
