export default {
    template: `
    <form @submit.prevent="add">
        <div class="border border-grey-600">
            <input class="bg-gray-700" v-model="newAssignment" placeholder="New assignment..." class="p-2"/>
            <button type="submit" class="p-2 border-l bg-gray-800 hover:bg-gray-700">Add</button>
        </div>
    </form>
    `,

    data() {
        return {
            newAssignment: ''
        }
    },

    methods: {
        add(){            
            this.$emit('add', this.newAssignment);
            // this.assignments.push({
            //     name: this.newAssignment,
            //     complete: false,
            //     id: this.assignments.length + 1
            // });

            this.newAssignment = ''
        }
    }
}