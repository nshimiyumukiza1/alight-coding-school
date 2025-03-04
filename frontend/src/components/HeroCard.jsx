// eslint-disable-next-line react/prop-types
const HeroCard = ({ title, description, image }) => {
	return (
		<div className="grid items-center grid-cols-2 gap-x-8">
			<div className="flex flex-col gap-y-3">
				<h2 className="text-2xl font-semibold text-blue-700">{title}</h2>
				<p>{description}</p>
			</div>
			<div>
        <img src={image.srcLink} alt={image.altText} className="w-11/12 h-40 mx-auto" />
      </div>
		</div>
	);
};

export default HeroCard;
