function SectionHeading({ tag, icon: Icon, title, accent, description }) {
  return (
    <div className="section-heading reveal">
      <span className="section-tag">{Icon && <Icon />} {tag}</span>
      <h2>
        {title} {accent && <span>{accent}</span>}
      </h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default SectionHeading
