import {Circle, makeScene2D, Img, Layout, Path, Icon} from '@motion-canvas/2d';
import {createRef, easeInCubic, easeInOutCubic, easeOutCubic} from '@motion-canvas/core';
import gradioLogo from '../img/gradio-color.svg';
import motionCanvasLogo from '../img/motion-canvas-logo.svg';

export default makeScene2D(function* (view) {
  // Create your animations here

  const heartIcon = createRef<Icon>();

  view.add(
    <Layout layout direction={'row'} layout
    size={'100%'}
    padding={100} gap={0} alignItems={'center'} justifyContent={'center'}>
      <Img src={gradioLogo} width='25%'/>
      <Icon ref={heartIcon} icon="material-symbols-light:add-2-rounded" color="black" width='20%' margin={-30}/>
      <Img src={motionCanvasLogo} width='25%'/>
      <Icon ref={heartIcon} icon="material-symbols-light:equal" color="black" width='20%' margin={-30}/>
      <Icon ref={heartIcon} icon="material-symbols-light:favorite" color="#ff6470" width='25%'/>
      {/* Placeholder heart icon as favorite */}
    </Layout>
  );

  yield* heartIcon().scale(1.5, 1, easeInOutCubic).to(1, 1, easeInOutCubic);
});
