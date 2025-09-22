export default function SectionHeader({sectionHeaderText}){
    return(<div className="flex flex-col justify-center items-center my-15">
        <h2 className="text-5xl mb-4 capitalize">{sectionHeaderText}</h2>
        <span className="h-0.5 w-20 rounded-4xl bg-blue-600"></span>
    </div>)
}