import withFlowbiteReact from "flowbite-react/plugin/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
     images: {
    domains: ['localhost'],
  },
};

export default withFlowbiteReact(nextConfig);