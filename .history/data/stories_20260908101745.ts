export type Story = {
  id: string;
  name: string;
  role: string;
  company?: string;
  image: string;
  featured?: boolean;
};

export const stories: Story[] = [
  {
    id: "emily-davis",
    name: "Emily Davis",
    role: "CEO",
    company: "GreenTech Solutions",
    image: "/images/manufy/story-feature.svg",
    featured: true,
  },
  {
    id: "john-smith",
    name: "John Smith",
    role: "Operations Manager",
    image: "/images/manufy/story-operator.svg",
  },
  {
    id: "jane-doe",
    name: "Jane Doe",
    role: "Automotive Supplier",
    image: "/images/manufy/story-engineer.svg",
  },
];
