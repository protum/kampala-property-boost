import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title: string;
  description: string;
}

const SEOHead = ({ title, description }: SEOHeadProps) => (
  <Helmet>
    <title>{title} | Astute Property Managers — Kampala</title>
    <meta name="description" content={description} />
  </Helmet>
);

export default SEOHead;
