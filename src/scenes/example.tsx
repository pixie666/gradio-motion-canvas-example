import {Circle, makeScene2D, Img, Rect, Path, Icon} from '@motion-canvas/2d';
import {createRef, easeInCubic, easeInOutCubic, easeOutCubic, PlopSpring, SmoothSpring, spring, all, waitFor} from '@motion-canvas/core';
import gradioLogoSvg from '../img/gradio-color.svg';
import motionCanvasLogoSvg from '../img/motion-canvas-logo.svg';

export default makeScene2D(function* (view) {
  // Create your animations here

  view.fill('white'); // set the background of this scene

  const gradioLogo = createRef<Img>();
  const addIcon = createRef<Icon>();
  const motionCanvasLogo = createRef<Img>();
  const plusIcon = createRef<Icon>();
  const heartIcon = createRef<Icon>();


  view.add(
    <Rect layout direction={'row'} size={'100%'} padding={100} gap={0} alignItems={'center'} justifyContent={'center'} color='red'>
      <Img ref={gradioLogo} src={gradioLogoSvg} width='25%' offset={[1,2]}/>
      <Icon ref={addIcon} icon="material-symbols-light:add-2-rounded" color="#404040" width='20%' margin={-10} />
      <Img ref={motionCanvasLogo} src={motionCanvasLogoSvg} width='25%'  margin={-10} />
      <Icon ref={plusIcon} icon="material-symbols-light:equal" color="#404040" width='20%' margin={-30} />
      <Icon ref={heartIcon} icon="material-symbols-light:favorite" color="#ff6470" width='25%' />
      {/* Placeholder heart icon as favorite */}
    </Rect>
    
  );

  let initalMargin = 1000;
  gradioLogo().margin.bottom(initalMargin);
  addIcon().margin.bottom(initalMargin);
  motionCanvasLogo().margin.bottom(initalMargin);
  plusIcon().margin.bottom(initalMargin);
  heartIcon().margin.bottom(initalMargin);

  const MySpring = {
    mass: 0.04,
    stiffness: 10.0,
    damping: 0.85,
    initialVelocity: 8.0,
  };

  let springInAnim = function(obj : any) {
    return spring(MySpring, initalMargin, 0, 5, value => {
      obj().margin.bottom(value);
    });
  };

  yield* springInAnim(gradioLogo);
  yield* springInAnim(addIcon);
  yield* springInAnim(motionCanvasLogo);
  yield* springInAnim(plusIcon);
  yield* springInAnim(heartIcon);

  yield * waitFor(1);

  // let them fade away
  yield* all(
    gradioLogo().opacity(0, 1, easeOutCubic),
    addIcon().opacity(0, 1, easeOutCubic),
    motionCanvasLogo().opacity(0, 1, easeOutCubic),
    plusIcon().opacity(0, 1, easeOutCubic),
    heartIcon().opacity(0, 1, easeOutCubic),
  );

  yield * waitFor(1);

});
