let myData = null;
let apiKey = Cookies.get("x-api-key");
$("#loader").css("display", "");
$("#main-content").css("display", "none");
$(document).ready(function () {
    $('[data-toggle="tooltip"]').tooltip();
})
$(document).ready(function () {
    $.ajax({
        type: "GET", url: "https://nailbiter.tusker.ai/get-video-details",
        headers: {'x-api-key': apiKey},
        contentType: 'application/json; charset=utf-8',
        success: function (result) {
            myData = result
            let finalResult = '';
            let indexNo = 1;
            let getCredit = "";


            for (const index in myData.data.model_data) {
                finalResult = finalResult + `<tr>
                                            <td>${indexNo}</td>
                                               <td>${myData.data.model_data[index].model_id}</td>
                                                <td>${myData.data.model_data[index].model_name}</td>
                                                  <td> 
                                                  <a  data-toggle="tooltip" data-placement="bottom" title="${toHoursAndMinutes(myData.data.model_data[index].total_video_length)}">
                                                    ${myData.data.model_data[index].total_video_length}</a></td>
                                              <td><span data-toggle="modal" data-target="#myModal"><i
                            class="fa fa-info-circle fa-lg fa-primary" onclick="getVideoDetails('${myData.data.model_data[index].model_id}')"></i></span></td>
                                          </tr>`
                indexNo++;


            }

            getCredit = getCredit + `
                <a  data-toggle="tooltip" data-placement="bottom" title="${toHoursAndMinutes(myData.data.client_limit)}" >
                <span>${myData.data.client_limit}</span>
                </a>
            `
            $('#getCredit').html(getCredit)
            $('#resultData').html(finalResult)
            $('#example').dataTable({
                "ordering": false
            });

            $("#loader").css("display", "none");
            $("#main-content").css("display", "");
        }


    });


});

function getVideoDetails(model_id) {
    let videoDetails = '';
    let indexNo = 1;
    let getDate = '';
    let video_data_length = '';

    for (const index in myData.data.model_data) {
        if (model_id === myData.data.model_data[index].model_id) {
            for (const videoIndex in myData.data.model_data[index].video_data) {
                video_data_length = myData.data.model_data[index].video_data;
                getDate = moment.utc(myData.data.model_data[index].video_data[videoIndex].received_timestamp).local().format("YYYY-MM-DD hh:mm:ss A ");
                videoDetails = videoDetails + `<tr>
                                                <td>${indexNo}</td>
                                                   <td>${getDate}</td>
                                                   <td>${myData.data.model_data[index].video_data[videoIndex].video_id}</td>
                                                <td>   
                                               <a  data-toggle="tooltip" data-placement="bottom" title="${toHoursAndMinutes(myData.data.model_data[index].video_data[videoIndex].video_length)}">
                                               ${myData.data.model_data[index].video_data[videoIndex].video_length} </a></td>

                                              </tr>`
                indexNo++;
            }
        }
    }

    $('#resultDataModel').html(videoDetails)
    $('#videoDetails').css("display", "");
    $('#noDataError').html("");

    if (video_data_length.length === 0) {
        $('#videoDetails').css("display", "none");
        $('#noDataError').html(`<div>No Data Found</div>`);
    }

}


function toHoursAndMinutes(totalSeconds) {

    const totalMinutes = Math.floor(totalSeconds / 60);

    const seconds = totalSeconds % 60;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const result = hours + "H" + " :" + minutes + "M" + " :" + seconds + "S"
    return result;
}


