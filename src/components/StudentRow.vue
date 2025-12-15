<script setup>
    import {ref} from 'vue'
const props = defineProps({
    student:Object
})
const isStudentPresent = ref(props.student.present)

const emit = defineEmits(['arrived-or-left' , 'delete-student'])

const notifyArrivedOrLeft = () => {
emit('arrived-or-left', props.student,isStudentPresent.value) //will tell the parents weather or not a student has arrived or left 

}
const confirmThenDeleteStudent = ()=>{
    emit ('delete-student' ,props.student)

}



</script>

<template>

<tr   v-bind:class="{present:student.present, absent:!student.present}">
                            <td>{{student.name}}</td>
                            <td>{{student.starID}}</td>
                            <td>
                                <input type="checkbox" v-model="isStudentPresent" v-on:change="notifyArrivedOrLeft(student)">
                                <span v-if ="student.present" class=" mx-3">Here!</span>
                                <span v-else class="mx-3">Not present</span>
                            </td> <!--check box for present-->
                            <td>
                                <button v-on:click="confirmThenDeleteStudent"class="btn btn-danger" > <!-- delete button-->
                                    <i class ="bi bi-trash-fill"></i> Delete</button>
                            </td> <!--delete button-->

                        </tr>    

</template>

<!--styles for the student row-->
<style scoped>
    
    .present {
    color: gray;
    font-style: italic;
}

.absent {
    color: black;
    font-weight: bold;
}

</style>