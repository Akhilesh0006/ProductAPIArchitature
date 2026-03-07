using System.Diagnostics.Eventing.Reader;

namespace ProductAPIArchitature.Models
{
    public class Product
    {
        public int Id { get; set; } 
        public string Name { get; set; }
        public string Description { get; set; }
        public Double Price { get; set; }
        public int Stock { get; set; }

        public bool IsActive { get; set; }
        public DateTime Created { get; set; } = DateTime.Now;

    }
}
