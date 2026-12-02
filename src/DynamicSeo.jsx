import PropTypes from "prop-types";
import SEO from "./DynmikSeo2026";

function DynamicSeo({ title, description, keywords }) {
  return <SEO title={title} description={description} keywords={keywords} />;
}
export default DynamicSeo;

DynamicSeo.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
};
