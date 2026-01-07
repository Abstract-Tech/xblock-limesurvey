/* Javascript for LimeSurveyXBlock. */
function LimeSurveyXBlock(runtime, element) {

    $(element).find('.save-button').bind('click', function(event) {
        event.preventDefault();
        var handlerUrl = runtime.handlerUrl(element, 'studio_submit');
        var data = {
            display_name: $(element).find('input[name=limesurvey_display_name]').val(),
            survey_id: $(element).find('input[name=limesurvey_survey_id]').val(),
            limesurvey_url: $(element).find('input[name=limesurvey_url]').val(),
            api_username: $(element).find('input[name=limesurvey_api_username]').val(),
            api_password: $(element).find('input[name=limesurvey_api_password]').val(),
            anonymous_survey: Number($(element).find('select[name=limesurvey_anonymous_survey]').val()),
        };
        runtime.notify('save', {state: 'start'});
        $.post(handlerUrl, JSON.stringify(data)).done(function() {
            runtime.notify('save', {state: 'end'});
        }).fail(function() {
            runtime.notify('error', {msg: 'Failed to save LimeSurvey settings.'});
        });
      });

    $(element).find('.cancel-button').bind('click', function(event) {
        event.preventDefault();
        runtime.notify('cancel', {});
    });
}
