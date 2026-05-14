import Image from "next/image";

type Props = {
  project: {
    imageUrl: string;
    title: string;
  };
  onClick?: () => void;
};

export default function ProjectCard({ project, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="relative group w-full h-full cursor-pointer"
    >
      <Image
        src={project.imageUrl}
        alt={project.title}
        width={1920}
        height={1080}
        className="w-full h-full object-contain mx-auto rounded-2xl"
      />

      <div className="absolute inset-0 bg-[#fcbc30] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center rounded-2xl">
        <p className="uppercase font-semibold text-white text-2xl">
          {project.title}
        </p>
      </div>
    </div>
  );
}