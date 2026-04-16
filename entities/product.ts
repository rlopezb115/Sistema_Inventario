export class Product {
    constructor(
        public id: number,
        public name: string,
        public categoryId: number,
        public supplierId: number,
        public quantity: number,
        public price: number
    ) {}
}