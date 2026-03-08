export default {
    template: `
    <li>
        <label class="flex items-center justify-between hover:cursor-pointer text-white text-opacity-80 hover:text-opacity-100 p-2">
            {{ assignment.name }}
        
            <input class="ml-4" type="checkbox" v-model="assignment.complete">
        </label>
    </li>
    `,

    props: {
        assignment: Object
    }
}