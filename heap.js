class MinHeap {
    constructor() {
        this.heap = [];
    }

    // Получить индекс родителя
    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    // Получить индекс левого потомка
    getLeftChildIndex(i) {
        return 2 * i + 1;
    }

    // Получить индекс правого потомка
    getRightChildIndex(i) {
        return 2 * i + 2;
    }

    // Поменять местами два элемента
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    // Просеивание вверх (для вставки)
    siftUp() {
        let index = this.heap.length - 1;
        
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            
            // Сравниваем значения, а не свойства .height!
            if (this.heap[parentIndex] <= this.heap[index]) {
                break;
            }
            
            this.swap(parentIndex, index);
            index = parentIndex;
        }
    }

    // Просеивание вниз (для извлечения)
    siftDown() {
        let index = 0;
        const length = this.heap.length;
        
        while (true) {
            let leftChildIndex = this.getLeftChildIndex(index);
            let rightChildIndex = this.getRightChildIndex(index);
            let smallest = index;
            
            if (leftChildIndex < length && 
                this.heap[leftChildIndex] < this.heap[smallest]) {
                smallest = leftChildIndex;
            }
            
            if (rightChildIndex < length && 
                this.heap[rightChildIndex] < this.heap[smallest]) {
                smallest = rightChildIndex;
            }
            
            if (smallest === index) {
                break;
            }
            
            this.swap(index, smallest);
            index = smallest;
        }
    }

    // Добавить элемент
    insert(value) {
        this.heap.push(value);
        this.siftUp();
    }

    // Извлечь минимальный элемент
    extractMin() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();
        
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.siftDown();
        
        return min;
    }

    // Посмотреть минимальный элемент (без извлечения)
    peek() {
        return this.heap.length > 0 ? this.heap[0] : null;
    }

    // Размер кучи
    size() {
        return this.heap.length;
    }
}
