// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Download, FileText, Award } from "lucide-react";

// const LOR = () => {
//   // Add your LOR PDFs to the public folder (e.g., public/lor-1.pdf, public/lor-2.pdf)
//   const lorFiles = [
//     {
//       id: 1,
//       title: "Letter of Recommendation",
//       from: "Savatarr Technologies Pvt. Ltd.",
//       url: "/Letter_of_recommendation.pdf"
//     },
//     // {
//     //   id: 2,
//     //   title: "Letter of Recommendation 2",
//     //   from: "Company/Professor Name",
//     //   url: "/lor-2.pdf"
//     // },
//     // Add more LORs as needed
//   ];

//   return (
//     <section id="lor" className="py-20 relative">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16 animate-fade-in">
//           <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//             Letters of Recommendation
//           </h2>
//           <p className="text-muted-foreground text-lg">
//             Professional recommendations from my mentors and colleagues
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
//           {lorFiles.map((lor, index) => (
//             <Card 
//               key={lor.id} 
//               className="p-6 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 animate-fade-in-up"
//               style={{ animationDelay: `${index * 100}ms` }}
//             >
//               <div className="flex flex-col items-center text-center">
//                 <div className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-4">
//                   <Award className="h-10 w-10 text-primary" />
//                 </div>
                
//                 <h3 className="font-display font-semibold text-xl mb-1">
//                   {lor.title}
//                 </h3>
                
//                 <p className="text-muted-foreground text-sm mb-6">
//                   From: {lor.from}
//                 </p>

//                 <div className="flex flex-wrap gap-3 justify-center w-full">
//                   <Button
//                     size="sm"
//                     className="bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all flex-1 min-w-[120px]"
//                     asChild
//                   >
//                     <a href={lor.url} download>
//                       <Download className="mr-2 h-4 w-4" />
//                       Download
//                     </a>
//                   </Button>
                  
//                   <Button
//                     size="sm"
//                     variant="outline"
//                     className="border-border/50 bg-background/50 hover:bg-card flex-1 min-w-[120px]"
//                     asChild
//                   >
//                     <a href={lor.url} target="_blank" rel="noopener noreferrer">
//                       <FileText className="mr-2 h-4 w-4" />
//                       Preview
//                     </a>
//                   </Button>
//                 </div>
//               </div>
//             </Card>
//           ))}
//         </div>

//         {/* <div className="mt-8 p-4 rounded-lg bg-muted/20 max-w-2xl mx-auto text-center">
//           <p className="text-sm text-muted-foreground">
//             <strong className="text-foreground">Note:</strong> Upload your LOR PDFs to the{" "}
//             <code className="bg-background/50 px-2 py-1 rounded">public</code> folder and update the URLs in{" "}
//             <code className="bg-background/50 px-2 py-1 rounded">src/components/LOR.tsx</code>
//           </p>
//         </div> */}
//       </div>
//     </section>
//   );
// };

// export default LOR;

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, FileText, Award } from "lucide-react";

const LOR = () => {
  const lorFiles = [
    {
      id: 1,
      title: "Letter of Recommendation",
      from: "Savatar Technologies Pvt. Ltd.",
      url: "/Letter_of_recommendation.pdf"
    },
    // If add more then one now then use upper commented code . 
  ];

  return (
    <section id="lor" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Letters of Recommendation
          </h2>
          <p className="text-muted-foreground text-lg">
            Professional recommendations from my mentors and colleagues
          </p>
        </div>

        {/* Changed from grid to flex for better centering */}
        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {lorFiles.map((lor, index) => (
            <Card 
              key={lor.id} 
              className="p-6 border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 animate-fade-in-up w-full md:max-w-md"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-4">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                
                <h3 className="font-display font-semibold text-xl mb-1">
                  {lor.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-6">
                  From: {lor.from}
                </p>

                <div className="flex flex-wrap gap-3 justify-center w-full">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-primary to-secondary hover:shadow-glow transition-all flex-1 min-w-[120px]"
                    asChild
                  >
                    <a href={lor.url} download>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </a>
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-border/50 bg-background/50 hover:bg-card flex-1 min-w-[120px]"
                    asChild
                  >
                    <a href={lor.url} target="_blank" rel="noopener noreferrer">
                      <FileText className="mr-2 h-4 w-4" />
                      Preview
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* <div className="mt-8 p-4 rounded-lg bg-muted/20 max-w-2xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> Upload your LOR PDFs to the{" "}
            <code className="bg-background/50 px-2 py-1 rounded">public</code> folder and update the URLs in{" "}
            <code className="bg-background/50 px-2 py-1 rounded">src/components/LOR.tsx</code>
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default LOR;